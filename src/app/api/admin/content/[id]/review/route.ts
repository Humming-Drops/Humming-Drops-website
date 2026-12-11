import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { requestPageReview } from "@/lib/content-storage";

/** Editors without publish rights ask a publisher to check and publish a page. */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  const { id } = await params;
  if (!isUuid(id)) return apiError("Invalid id.", 400);
  try {
    const page = await requestPageReview(id, staff.user.id);
    return NextResponse.json({ success: true, reviewRequestedAt: page.reviewRequestedAt });
  } catch (error) {
    if (error instanceof Error && error.message === "Content page not found.") return apiError(error.message, 404);
    console.error("[ADMIN CONTENT REVIEW ERROR]:", error);
    return apiError("Could not send the review request.", 500);
  }
}
