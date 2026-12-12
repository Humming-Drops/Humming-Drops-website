import { desc, eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { mediaFiles } from "@/lib/db/schema";

export async function recordUpload(url: string, sizeBytes: number, actorUserId: string, fileName?: string) {
  if (!isDatabaseConfigured()) return;
  await db
    .insert(mediaFiles)
    .values({ url, sizeBytes, uploadedByUserId: actorUserId, fileName: fileName?.slice(0, 120) })
    .onConflictDoNothing({ target: mediaFiles.url });
}

export async function listMedia(limit = 200) {
  if (!isDatabaseConfigured()) return [];
  return db.select().from(mediaFiles).orderBy(desc(mediaFiles.createdAt)).limit(limit);
}

/** Takes a picture off the list. The file itself stays, so pages that already use it keep working. */
export async function removeFromLibrary(id: string) {
  await db.delete(mediaFiles).where(eq(mediaFiles.id, id));
}
