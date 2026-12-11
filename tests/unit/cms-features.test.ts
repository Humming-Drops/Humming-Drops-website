import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { validateContentData, isImageUrl, type ContentTemplateSchema } from "../../src/lib/content-validation";
import { detectImageType } from "../../src/lib/image-type";
import { parseSiteText } from "../../src/lib/site-text";
import { defaultSiteText } from "../../src/lib/site-text-storage";

const builder: ContentTemplateSchema = { fields: [{ key: "blocks", label: "Blocks", type: "blocks", required: true }] };
const errorsFor = (blocks: unknown) => validateContentData(builder, { blocks }).map((e) => e.message);

describe("Page builder blocks", () => {
  it("accepts well formed blocks", () => {
    assert.deepEqual(
      errorsFor([
        { type: "text", text: "Hello" },
        { type: "image", url: "/api/local-storage/content/abc-jpg" },
        { type: "button", text: "Go", url: "https://example.com" },
        { type: "question", text: "Why?", extra: "Because." },
      ]),
      []
    );
  });

  it("rejects empty pages, unknown blocks and script links", () => {
    assert.equal(errorsFor([]).length, 1);
    assert.deepEqual(errorsFor([{ type: "video", text: "x" }]), ["Block 1 has an unknown type."]);
    assert.equal(errorsFor([{ type: "button", text: "Go", url: "javascript:alert(1)" }]).length, 1);
  });
});

describe("Image uploads", () => {
  it("identifies images by their bytes and refuses anything else", () => {
    assert.equal(detectImageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), "jpg");
    assert.equal(detectImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47])), "png");
    assert.equal(detectImageType(new TextEncoder().encode("<svg onload=alert(1)>")), null);
  });

  it("does not let an image path escape the upload folder", () => {
    assert.equal(isImageUrl("/api/local-storage/content/../../secret"), false);
    assert.equal(isImageUrl("//evil.example/x.png"), false);
  });
});

describe("Editable website text", () => {
  it("accepts the defaults", () => {
    assert.ok("value" in parseSiteText(defaultSiteText()));
  });

  it("refuses a blank headline or no questions", () => {
    assert.ok("error" in parseSiteText({ ...defaultSiteText(), heroTitle: " " }));
    assert.ok("error" in parseSiteText({ ...defaultSiteText(), faqs: [] }));
  });
});
