import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-response";
import { requireStaff } from "@/lib/content-api";
import { detectImageType } from "@/lib/image-type";
import { recordUpload } from "@/lib/media-storage";
import { isCloudinaryConfigured, uploadFile } from "@/lib/storage";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const staff = await requireStaff("content:write");
  if (staff.error) return staff.error;

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 64 * 1024) {
    return apiError("Pictures must be 5 MB or smaller.", 413);
  }
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return apiError("Choose a picture to upload.", 400);
  if (file.size > MAX_BYTES) return apiError("Pictures must be 5 MB or smaller.", 413);

  const buffer = Buffer.from(await file.arrayBuffer());
  const type = detectImageType(buffer);
  if (!type) return apiError("Use a JPG, PNG or WebP picture.", 400);

  if (!isCloudinaryConfigured() && process.env.NODE_ENV === "production") {
    return apiError("Picture uploads need Cloudinary to be set up. You can paste an image link instead.", 503);
  }

  try {
    // The local file name carries the type so it can be served correctly.
    const name = isCloudinaryConfigured() ? randomUUID() : `${randomUUID()}-${type}`;
    const { url } = await uploadFile(buffer, { folder: "content", filename: name });
    await recordUpload(url, file.size, staff.user.id, file.name).catch((error) => console.error("[MEDIA RECORD ERROR]:", error));
    return NextResponse.json({ success: true, url }, { status: 201 });
  } catch (error) {
    console.error("[ADMIN CONTENT UPLOAD ERROR]:", error);
    return apiError("The upload failed. Try again.", 500);
  }
}
