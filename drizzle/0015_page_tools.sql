-- Review requests, old-address redirects, saved page templates, the picture library and SEO fields.
ALTER TABLE "content_pages" ADD COLUMN IF NOT EXISTS "review_requested_at" timestamp with time zone;
--> statement-breakpoint
ALTER TABLE "content_pages" ADD COLUMN IF NOT EXISTS "review_requested_by_user_id" uuid REFERENCES "users"("id") ON DELETE SET NULL;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "page_redirects" (
  "from_slug" text PRIMARY KEY NOT NULL,
  "to_slug" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "page_redirects" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "media_files" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "url" text NOT NULL UNIQUE,
  "file_name" text,
  "size_bytes" integer NOT NULL,
  "uploaded_by_user_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "media_files" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "saved_layouts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "layout" jsonb NOT NULL,
  "created_by_user_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "saved_layouts" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
UPDATE "content_templates" SET "schema" = '{"fields":[{"key":"layout","label":"Page layout","type":"layout","required":true},{"key":"kind","label":"Page type","type":"text","required":false,"maxLength":40},{"key":"summary","label":"Summary","type":"text","required":false,"maxLength":200},{"key":"date","label":"Date","type":"text","required":false,"maxLength":60},{"key":"time","label":"Time","type":"text","required":false,"maxLength":60},{"key":"place","label":"Place","type":"text","required":false,"maxLength":120},{"key":"seoTitle","label":"Search title","type":"text","required":false,"maxLength":70},{"key":"seoDescription","label":"Search description","type":"text","required":false,"maxLength":160},{"key":"seoImage","label":"Share picture","type":"text","required":false,"maxLength":500}]}'::jsonb
WHERE "slug" = 'visual-page';
