import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex flex-1 p-3 sm:p-4">
      <div className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-sage px-6 py-24 text-center">
        <h1 className="max-w-[12ch] font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] text-ink">Page not found</h1>
        <p className="mt-5 max-w-sm text-lg text-ink">The page may have moved, or the address has a typo.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-papaya !min-h-[52px] !px-8">
            Back to home
          </Link>
          <Link href="/plans" className="btn-line !min-h-[52px] !px-8">
            See plans
          </Link>
        </div>
      </div>
    </div>
  );
}
