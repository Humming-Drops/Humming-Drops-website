import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { layoutError } from "../../src/lib/layout";
import { kindOf, PAGE_KINDS, starterLayout, summaryOf, toLayout, type PageKind } from "../../src/lib/page-kinds";
import { SAMPLE_CONTENT } from "../../src/lib/content-templates";

describe("Page types", () => {
  it("every type starts with a valid page that shows its name", () => {
    for (const kind of Object.keys(PAGE_KINDS) as PageKind[]) {
      const layout = starterLayout(kind, "My page");
      assert.equal(layoutError(layout), null, kind);
      assert.equal(layout.content[0].props.text, "My page", kind);
    }
  });

  it("converts pages made with every old template", () => {
    for (const [slug, data] of Object.entries(SAMPLE_CONTENT)) {
      const layout = toLayout(slug, data);
      assert.equal(layoutError(layout), null, slug);
      assert.ok(layout.content.length > 1, slug);
    }
  });

  it("keeps the type of old and new pages", () => {
    assert.equal(kindOf("event", {}), "event");
    assert.equal(kindOf("simple-page", {}), "page");
    assert.equal(kindOf("visual-page", { kind: "offer" }), "offer");
    assert.equal(kindOf("visual-page", { kind: "nonsense" }), "page");
  });

  it("summarises a page from its first text block", () => {
    assert.equal(summaryOf({ layout: toLayout("page", { heading: "A", body: "Hello there" }) }), "Hello there");
  });
});
