import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { apiError } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { parseTheme } from "@/lib/theme";
import { saveTheme } from "@/lib/theme-storage";

// The theme applies to the whole live site, so both actions need publish rights.
export async function PUT(request: Request) {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  const parsed = parseTheme(await request.json().catch(() => null));
  if ("error" in parsed) return apiError(parsed.error, 400);
  try {
    await saveTheme(parsed.value, staff.user.id);
    revalidatePath("/", "layout");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[THEME SAVE ERROR]:", error);
    return apiError("Failed to save the theme.", 500);
  }
}

export async function DELETE() {
  const staff = await requireStaff("content:publish");
  if (staff.error) return staff.error;
  try {
    await saveTheme(null, staff.user.id);
    revalidatePath("/", "layout");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[THEME RESET ERROR]:", error);
    return apiError("Failed to reset the theme.", 500);
  }
}
