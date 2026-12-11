import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { apiError } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { parseSiteText } from "@/lib/site-text";
import { saveSiteText } from "@/lib/site-text-storage";

// Saving changes the live site straight away, so it needs publish rights.
export async function PUT(request: Request) {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  const parsed = parseSiteText(await request.json().catch(() => null));
  if ("error" in parsed) return apiError(parsed.error, 400);
  try {
    await saveSiteText(parsed.value, staff.user.id);
    for (const path of ["/", "/plans", "/contact"]) revalidatePath(path);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[SITE TEXT SAVE ERROR]:", error);
    return apiError("Failed to save.", 500);
  }
}
