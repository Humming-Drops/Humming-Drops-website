import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { apiError } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { isSitePageId, layoutError, SITE_PAGES, type Layout } from "@/lib/layout";
import { listLayoutHistory, resetLayout, saveLayout } from "@/lib/layout-storage";

type Context = { params: Promise<{ page: string }> };

export async function GET(_request: Request, { params }: Context) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;
  const { page } = await params;
  if (!isSitePageId(page)) return apiError("Unknown page.", 404);
  try {
    return NextResponse.json({ history: await listLayoutHistory(page) });
  } catch (error) {
    console.error("[LAYOUT HISTORY ERROR]:", error);
    return apiError("Failed to load history.", 500);
  }
}

export async function PUT(request: Request, { params }: Context) {
  const body = await request.json().catch(() => null);
  const publish = body?.publish === true;
  // Drafts are private; publishing changes the live site.
  const staff = await requireStaff(publish ? "content:publish" : "content:write");
  if (staff.error) return staff.error;
  const { page } = await params;
  if (!isSitePageId(page)) return apiError("Unknown page.", 404);
  const problem = layoutError(body?.layout);
  if (problem) return apiError(problem, 400);

  try {
    await saveLayout(page, body.layout as Layout, publish, staff.user.id);
    if (publish) revalidatePath(SITE_PAGES[page].path);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[LAYOUT SAVE ERROR]:", error);
    return apiError("Failed to save the page.", 500);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  const { page } = await params;
  if (!isSitePageId(page)) return apiError("Unknown page.", 404);
  try {
    await resetLayout(page, staff.user.id);
    revalidatePath(SITE_PAGES[page].path);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[LAYOUT RESET ERROR]:", error);
    return apiError("Failed to reset the page.", 500);
  }
}
