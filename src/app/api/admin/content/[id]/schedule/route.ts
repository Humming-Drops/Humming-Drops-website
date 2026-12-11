import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { scheduleContentPage } from "@/lib/content-storage";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  const { id } = await params;
  if (!isUuid(id)) return apiError("Invalid id.", 400);

  const body = await request.json().catch(() => null);
  const parse = (value: unknown) => {
    if (value === null || value === "") return null;
    const date = typeof value === "string" ? new Date(value) : null;
    return date && !Number.isNaN(date.getTime()) ? date : undefined;
  };
  const publishAt = parse(body?.publishAt ?? null);
  const unpublishAt = parse(body?.unpublishAt ?? null);
  if (publishAt === undefined || unpublishAt === undefined) return apiError("Enter valid dates.", 400);
  if (publishAt && unpublishAt && unpublishAt <= publishAt) {
    return apiError("The end must be after the start.", 400);
  }

  try {
    const page = await scheduleContentPage(id, publishAt, unpublishAt, staff.user.id);
    return NextResponse.json({ success: true, page });
  } catch (error) {
    if (error instanceof Error && error.message === "Content page not found.") return apiError(error.message, 404);
    console.error("[ADMIN CONTENT SCHEDULE ERROR]:", error);
    return apiError("Failed to save the schedule.", 500);
  }
}
