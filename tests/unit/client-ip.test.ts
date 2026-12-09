import { describe, it, expect } from "vitest";
import { clientIp } from "@/lib/rate-limit";

const req = (headers: Record<string, string>) => new Request("http://x.invalid", { headers });

describe("clientIp", () => {
  it("prefers x-real-ip set by the edge", () => {
    expect(clientIp(req({ "x-real-ip": "203.0.113.5", "x-forwarded-for": "198.51.100.1, 10.0.0.1" }))).toBe("203.0.113.5");
  });
  it("falls back to the last forwarded hop, not a client-supplied first one", () => {
    expect(clientIp(req({ "x-forwarded-for": "6.6.6.6, 203.0.113.9" }))).toBe("203.0.113.9");
  });
  it("is 'unknown' without proxy headers", () => {
    expect(clientIp(req({}))).toBe("unknown");
  });
});
