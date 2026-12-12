import { NextResponse } from "next/server";
import { apiError, isUuid } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { SavedLayoutError, deleteSavedLayout, listSavedLayouts, saveLayoutTemplate } from "@/lib/saved-layouts";
import type { Layout } from "@/lib/layout";

export async function GET() {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  return NextResponse.json({ templates: await listSavedLayouts() });
}

export async function POST(request: Request) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  const body = (await request.json().catch(() => null)) as { name?: unknown; layout?: Layout } | null;
  if (!body || typeof body.name !== "string") return apiError("Give the template a name.", 400);
  try {
    const template = await saveLayoutTemplate(body.name, body.layout as Layout, staff.user.id);
    return NextResponse.json({ success: true, template }, { status: 201 });
  } catch (error) {
    if (error instanceof SavedLayoutError) return apiError(error.message, 400);
    console.error("[SAVED LAYOUT ERROR]:", error);
    return apiError("Could not save the template.", 500);
  }
}

export async function DELETE(request: Request) {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!isUuid(id)) return apiError("Invalid id.", 400);
  await deleteSavedLayout(id);
  return NextResponse.json({ success: true });
}
