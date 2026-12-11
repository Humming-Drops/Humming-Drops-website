import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { buildDailyOps, toCsv, type OpsSubscription } from "../../src/lib/admin-ops";
import { EXTRA_CONTENT_TEMPLATES, SAMPLE_CONTENT } from "../../src/lib/content-templates";
import { validateContentData } from "../../src/lib/content-validation";

const sub = (over: Partial<OpsSubscription>): OpsSubscription => ({
  id: "1",
  reference: "HD-1",
  status: "confirmed_active",
  name: "A",
  phone: "9000000000",
  planName: "Standard",
  monthlyPriceINR: 3500,
  createdAt: "2027-01-01T06:00:00.000Z",
  pauseStart: null,
  pauseEnd: null,
  address: "",
  area: "",
  diet: "",
  deliveryNotes: "",
  ...over,
});

// 2027-01-04 is a Monday; 2027-01-03 is a Sunday.
const MONDAY = "2027-01-04";

describe("Daily operations", () => {
  it("delivers to active members and to pauses that have not started or have ended", () => {
    const ops = buildDailyOps(
      [
        sub({ id: "active" }),
        sub({ id: "paused-now", status: "paused", pauseStart: "2027-01-01", pauseEnd: "2027-01-10" }),
        sub({ id: "paused-later", status: "paused", pauseStart: "2027-02-01", pauseEnd: "2027-02-05" }),
        sub({ id: "paused-over", status: "paused", pauseStart: "2026-12-01", pauseEnd: "2027-01-03" }),
        sub({ id: "cancelled", status: "cancelled" }),
      ],
      MONDAY
    );
    assert.deepEqual(ops.deliveries.map((s) => s.id).sort(), ["active", "paused-later", "paused-over"]);
    assert.deepEqual(ops.pauseEnded.map((s) => s.id), ["paused-over"]);
    assert.deepEqual(ops.pausedToday.map((s) => s.id), ["paused-now"]);
    assert.equal(ops.monthlyValueINR, 4 * 3500);
  });

  it("has no deliveries on a Sunday", () => {
    assert.equal(buildDailyOps([sub({})], "2027-01-03").deliveries.length, 0);
  });

  it("lists the longest-waiting registration first", () => {
    const ops = buildDailyOps(
      [
        sub({ id: "new", status: "pending_confirmation", createdAt: "2027-01-04T03:00:00.000Z" }),
        sub({ id: "old", status: "pending_confirmation", createdAt: "2027-01-01T03:00:00.000Z" }),
      ],
      MONDAY
    );
    assert.deepEqual(ops.toConfirm.map((s) => [s.id, s.waitingDays]), [["old", 3], ["new", 0]]);
  });

  it("neutralises spreadsheet formulas and escapes quotes in CSV", () => {
    assert.equal(toCsv([["=HYPERLINK(1)", 'say "hi"']]), `"'=HYPERLINK(1)","say ""hi"""`);
  });
});

describe("Content templates", () => {
  it("has sample text that passes each new template's own rules", () => {
    for (const template of EXTRA_CONTENT_TEMPLATES) {
      assert.deepEqual(validateContentData(template.schema, SAMPLE_CONTENT[template.slug]), [], template.slug);
    }
  });
});
