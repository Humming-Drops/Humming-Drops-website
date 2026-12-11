import Image from "next/image";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-shell";

/** Sign in / sign up layout: a rounded photo with one line, beside the form. */
export function AuthSplit({ line, children }: { line: string; children: React.ReactNode }) {
  return (
    <div className="grid flex-1 gap-4 p-3 sm:p-4 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
      <div className="relative isolate hidden items-end overflow-hidden rounded-3xl p-12 lg:flex">
        <Image src="/images/stock/hero-breakfast.jpg" alt="" fill priority sizes="50vw" className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <p className="max-w-[12ch] font-display text-6xl leading-[0.95] text-white">{line}</p>
      </div>
      <div className="flex items-center justify-center py-8">
        <AuthCard>
          <Suspense
            fallback={
              <div className="flex min-h-[360px] items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-emerald-800" aria-label="Loading form" />
              </div>
            }
          >
            {children}
          </Suspense>
        </AuthCard>
      </div>
    </div>
  );
}
