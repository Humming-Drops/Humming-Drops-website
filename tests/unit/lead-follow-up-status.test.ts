import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { FOLLOW_UP_STATUSES, isFollowUpStatus } from "../../src/lib/lead-follow-up-status";

describe("Lead follow-up status", () => {
  it("accepts only known statuses", () => {
    for (const s of FOLLOW_UP_STATUSES) assert.equal(isFollowUpStatus(s.value), true);
    for (const bad of ["", "done", null, 5, undefined]) assert.equal(isFollowUpStatus(bad), false);
  });
});
