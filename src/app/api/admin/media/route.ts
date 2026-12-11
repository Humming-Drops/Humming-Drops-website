import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { listMedia, removeFromLibrary } from "@/lib/media-storage";

export async function GET() {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  return NextResponse.json({ files: await listMedia() });
}

export async function DELETE(request: Request) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!isUuid(id)) return apiError("Invalid id.", 400);
  await removeFromLibrary(id);
  return NextResponse.json({ success: true });
}
