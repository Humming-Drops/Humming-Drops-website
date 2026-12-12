-- Who has been contacted about a registration, and what was said.
CREATE TABLE IF NOT EXISTS "lead_follow_ups" (
  "subscription_id" uuid PRIMARY KEY NOT NULL REFERENCES "user_subscriptions"("id") ON DELETE CASCADE,
  "status" text DEFAULT 'new' NOT NULL,
  "notes" text DEFAULT '' NOT NULL,
  "contacted_at" timestamp with time zone,
  "updated_by_user_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "lead_follow_ups" ENABLE ROW LEVEL SECURITY;
