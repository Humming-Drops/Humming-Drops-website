import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { savedLayouts } from "@/lib/db/schema";
import { layoutError, type Layout } from "@/lib/layout";

export class SavedLayoutError extends Error {}

export async function listSavedLayouts() {
  return db.select({ id: savedLayouts.id, name: savedLayouts.name, layout: savedLayouts.layout, createdAt: savedLayouts.createdAt }).from(savedLayouts).orderBy(desc(savedLayouts.createdAt)).limit(100);
}

export async function saveLayoutTemplate(name: string, layout: Layout, actorUserId: string) {
  const clean = name.trim();
  if (clean.length < 2 || clean.length > 60) throw new SavedLayoutError("Give the template a name of 2 to 60 characters.");
  const problem = layoutError(layout);
  if (problem) throw new SavedLayoutError(problem);
  const [row] = await db.insert(savedLayouts).values({ name: clean, layout, createdByUserId: actorUserId }).returning({ id: savedLayouts.id, name: savedLayouts.name });
  return row;
}

export async function deleteSavedLayout(id: string) {
  await db.delete(savedLayouts).where(eq(savedLayouts.id, id));
}
