-- Scheduled publishing, editable website text and the block-based page template.
ALTER TABLE "content_pages" ADD COLUMN IF NOT EXISTS "publish_at" timestamp with time zone;
--> statement-breakpoint
ALTER TABLE "content_pages" ADD COLUMN IF NOT EXISTS "unpublish_at" timestamp with time zone;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "site_settings" (
  "key" text PRIMARY KEY NOT NULL,
  "value" jsonb NOT NULL,
  "updated_by_user_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "site_settings" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
INSERT INTO "content_templates" ("slug", "name", "description", "schema") VALUES
('page-builder', 'Page Builder', 'Build your own page from blocks: headings, text, pictures, buttons, quotes and questions.', '{"fields":[{"key":"heading","label":"Page heading","type":"text","required":true,"maxLength":150},{"key":"blocks","label":"Blocks","type":"blocks","required":true}]}'::jsonb)
ON CONFLICT ("slug") DO NOTHING;
