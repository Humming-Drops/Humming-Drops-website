/** Follow-up progress of a registration. Safe to import in the browser. */
export const FOLLOW_UP_STATUSES = [
  { value: "new", label: "Not contacted yet" },
  { value: "contacted", label: "Contacted" },
  { value: "follow_up", label: "Needs another follow-up" },
  { value: "closed", label: "Closed" },
] as const;
export type FollowUpStatus = (typeof FOLLOW_UP_STATUSES)[number]["value"];
export const isFollowUpStatus = (v: unknown): v is FollowUpStatus => FOLLOW_UP_STATUSES.some((s) => s.value === v);
export const MAX_FOLLOW_UP_NOTES = 1000;
