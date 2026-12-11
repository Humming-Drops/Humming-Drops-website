import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { duplicateContentPage } from "@/lib/content-storage";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  const { id } = await params;
  if (!isUuid(id)) return apiError("Invalid id.", 400);
  try {
    const page = await duplicateContentPage(id, staff.user.id);
    return NextResponse.json({ success: true, page }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Content page not found.") return apiError(error.message, 404);
    console.error("[ADMIN CONTENT DUPLICATE ERROR]:", error);
    return apiError("Failed to copy the page.", 500);
  }
}
