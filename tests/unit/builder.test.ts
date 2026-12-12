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

describe("Buttons and extra blocks", () => {
  it("embeds only YouTube and Vimeo videos", async () => {
    const { videoEmbedUrl } = await import("../../src/components/sections/elements");
    assert.equal(videoEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    assert.equal(videoEmbedUrl("https://youtu.be/dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    assert.equal(videoEmbedUrl("https://vimeo.com/123456789"), "https://player.vimeo.com/video/123456789?dnt=1");
    for (const bad of ["http://youtu.be/dQw4w9WgXcQ", "https://evil.example/watch?v=dQw4w9WgXcQ", "javascript:alert(1)", "https://vimeo.com.evil.example/123456789", "", "nonsense"]) {
      assert.equal(videoEmbedUrl(bad), null, bad);
    }
  });

  it("every block starts with usable content", async () => {
    const { BLOCK_DEFAULTS } = await import("../../src/components/builder/defaults");
    for (const type of LAYOUT_BLOCK_TYPES) assert.ok(BLOCK_DEFAULTS[type], type);
    assert.equal(layoutError({ root: { props: {} }, content: LAYOUT_BLOCK_TYPES.map((type) => ({ type, props: { id: type, ...BLOCK_DEFAULTS[type] } })) }), null);
  });
});

describe("Block styling", () => {
  it("turns saved colours into safe CSS only", async () => {
    const { colourCss, contrastRatio } = await import("../../src/lib/block-style");
    assert.equal(colourCss("#12abEF"), "#12abEF");
    assert.equal(colourCss("white"), "#ffffff");
    assert.match(colourCss("primary") ?? "", /^rgb\(var\(--c-primary, \d+ \d+ \d+\)\)$/);
    for (const bad of ["red", "url(x)", "#12", "javascript:1", "expression(1)", 5, null]) assert.equal(colourCss(bad), undefined);
    assert.equal(Math.round(contrastRatio("#000000", "#ffffff")), 21);
  });
});

describe("Block looks", () => {
  it("keeps corner, outline and shadow choices to known values", async () => {
    const { CORNER_REM, BORDER_PX, SHADOW_CSS } = await import("../../src/lib/block-style");
    assert.deepEqual(Object.keys(CORNER_REM), ["square", "soft", "round"]);
    assert.equal(BORDER_PX.none, 0);
    assert.equal(SHADOW_CSS.none, undefined);
    assert.ok(SHADOW_CSS.soft && SHADOW_CSS.strong);
  });
  it("rejects a bad outline colour", async () => {
    const { layoutError } = await import("../../src/lib/layout");
    const page = (props: Record<string, unknown>) => ({ root: { props: {} }, content: [{ type: "Text", props: { id: "t", text: "x", ...props } }] });
    assert.ok(layoutError(page({ borderColor: "red; x" }) as never));
    assert.equal(layoutError(page({ borderColor: "#aabbcc" }) as never), null);
  });
});
