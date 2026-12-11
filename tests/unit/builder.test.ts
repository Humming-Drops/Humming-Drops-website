import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { LAYOUT_BLOCK_TYPES, SITE_PAGES, layoutError, type SitePageId } from "../../src/lib/layout";
import { defaultLayout } from "../../src/lib/default-layouts";
import { safeHref } from "../../src/components/builder/media";
import { defaultSiteText } from "../../src/lib/site-text-storage";
import { builderConfig } from "../../src/components/builder/config";

describe("Visual editor layouts", () => {
  it("has a valid original design for every site page", () => {
    for (const page of Object.keys(SITE_PAGES) as SitePageId[]) {
      assert.equal(layoutError(defaultLayout(page, defaultSiteText())), null, page);
    }
  });

  it("has an editor block for every block type that can be saved", () => {
    assert.deepEqual(Object.keys(builderConfig.components).sort(), [...LAYOUT_BLOCK_TYPES].sort());
  });

  it("refuses empty layouts and unknown blocks", () => {
    assert.ok(layoutError({ content: [] }));
    assert.ok(layoutError({ content: [{ type: "Script", props: { id: "1" } }] }));
    assert.ok(layoutError(null));
  });

  it("neutralises unsafe links", () => {
    assert.equal(safeHref("javascript:alert(1)"), "#");
    assert.equal(safeHref("//evil.example"), "#");
    assert.equal(safeHref("/plans"), "/plans");
    assert.equal(safeHref("https://wa.me/918618902810"), "https://wa.me/918618902810");
  });
});
