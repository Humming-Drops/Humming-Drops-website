import { eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/lib/db";
import { administrativeAuditLogs, leadFollowUps } from "@/lib/db/schema";
import { MAX_FOLLOW_UP_NOTES, isFollowUpStatus } from "@/lib/lead-follow-up-status";

export class FollowUpError extends Error {}

export async function listFollowUps() {
  if (!isDatabaseConfigured()) return new Map<string, { status: string; notes: string; contactedAt: Date | null }>();
  const rows = await db.select().from(leadFollowUps);
  return new Map(rows.map((r) => [r.subscriptionId, { status: r.status, notes: r.notes, contactedAt: r.contactedAt }]));
}

export async function saveFollowUp(subscriptionId: string, status: unknown, notes: unknown, actorUserId: string) {
  if (!isFollowUpStatus(status)) throw new FollowUpError("Choose a follow-up status.");
  const text = typeof notes === "string" ? notes.replace(/\u0000/g, "").trim() : "";
  if (text.length > MAX_FOLLOW_UP_NOTES) throw new FollowUpError(`Notes can be up to ${MAX_FOLLOW_UP_NOTES} characters.`);

  const [previous] = await db.select().from(leadFollowUps).where(eq(leadFollowUps.subscriptionId, subscriptionId)).limit(1);
  // The first time someone is marked contacted (or beyond), remember when.
  const contactedAt = status === "new" ? null : previous?.contactedAt ?? new Date();
  try {
    const [row] = await db
      .insert(leadFollowUps)
      .values({ subscriptionId, status, notes: text, contactedAt, updatedByUserId: actorUserId })
      .onConflictDoUpdate({
        target: leadFollowUps.subscriptionId,
        set: { status, notes: text, contactedAt, updatedByUserId: actorUserId, updatedAt: new Date() },
      })
      .returning();
    // The audit entry records the change, never the notes themselves.
    await db.insert(administrativeAuditLogs).values({
      actorUserId,
      action: "lead.follow_up_updated",
      resourceType: "lead",
      resourceId: subscriptionId,
      metadata: { status },
    });
    return row;
  } catch (error) {
    const e = error as { code?: string; cause?: { code?: string } };
    if ((e.cause?.code ?? e.code) === "23503") throw new FollowUpError("That registration no longer exists.");
    throw error;
  }
}
