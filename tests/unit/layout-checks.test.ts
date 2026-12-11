import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { layoutWarnings } from "../../src/lib/layout-checks";
import type { Layout } from "../../src/lib/layout";

const page = (...blocks: [string, Record<string, unknown>][]): Layout => ({
  root: { props: {} },
  content: blocks.map(([type, props], i) => ({ type, props: { id: `b${i}`, ...props } })),
});

describe("Layout checks", () => {
  it("passes a complete page", () => {
    assert.deepEqual(layoutWarnings(page(["Heading", { text: "Hi" }], ["Picture", { image: "/a.jpg", imageAlt: "A box" }], ["Button", { label: "Go", link: "/plans" }])), []);
  });
  it("flags pictures without a description, including inside lists", () => {
    assert.equal(layoutWarnings(page(["Picture", { image: "/a.jpg", imageAlt: "" }])).length, 1);
    assert.equal(layoutWarnings(page(["Gallery", { pictures: [{ image: "/a.jpg", imageAlt: "" }] }])).length, 1);
  });
  it("flags buttons without links, empty blocks, placeholders and videos", () => {
    const msgs = layoutWarnings(
      page(["Button", { label: "Go", link: "#" }], ["Text", { text: " " }], ["Numbers", { items: [{ value: "[Number]", label: "x" }] }], ["Video", { url: "", title: "" }])
    ).map((w) => w.message);
    assert.ok(msgs.some((m) => m.includes("no link")));
    assert.ok(msgs.some((m) => m.includes("empty")));
    assert.ok(msgs.some((m) => m.includes("placeholder")));
    assert.ok(msgs.some((m) => m.includes("video has no link")));
  });
});

describe("Layout checks: labels that are not buttons", () => {
  it("does not treat a number label as a button", () => {
    assert.deepEqual(layoutWarnings(page(["Numbers", { items: [{ value: "5", label: "things" }] }])), []);
  });
});
