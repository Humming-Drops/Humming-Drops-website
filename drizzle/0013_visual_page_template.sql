-- Pages built in the drag-and-drop editor.
INSERT INTO "content_templates" ("slug", "name", "description", "schema") VALUES
('visual-page', 'Drag and Drop Page', 'Build a page visually. Create and edit it from Design.', '{"fields":[{"key":"layout","label":"Page layout","type":"layout","required":true}]}'::jsonb)
ON CONFLICT ("slug") DO NOTHING;
