import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { auth, getAppUserById, hasPermission } from "@/lib/auth/server";
import { FollowUpError, saveFollowUp } from "@/lib/lead-follow-ups";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth();
  if (!userId) return apiError("Unauthorized", 401);
  if (!(await hasPermission("leads:read"))) return apiError("Forbidden", 403);
  const appUser = await getAppUserById(userId);
  if (!appUser) return apiError("Application account not linked", 404);

  const { id } = await params;
  if (!isUuid(id)) return apiError("Invalid id.", 400);
  const body = (await request.json().catch(() => null)) as { status?: unknown; notes?: unknown } | null;
  if (!body || typeof body !== "object") return apiError("Invalid request body", 400);

  try {
    const row = await saveFollowUp(id, body.status, body.notes, appUser.id);
    return NextResponse.json({ success: true, followUp: { status: row.status, notes: row.notes, contactedAt: row.contactedAt } });
  } catch (error) {
    if (error instanceof FollowUpError) return apiError(error.message, 400);
    console.error("[LEAD FOLLOW-UP ERROR]:", error);
    return apiError("Could not save the follow-up.", 500);
  }
}
