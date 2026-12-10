import Image from "next/image";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-shell";

/** Sign in / sign up layout: one photo with one line, beside the form. */
export function AuthSplit({ line, children }: { line: string; children: React.ReactNode }) {
  return (
    <div className="grid bg-paper lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image src="/images/stock/hero-breakfast.jpg" alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-emerald-800 px-10 py-8">
          <p className="max-w-md font-display text-3xl leading-tight text-white">{line}</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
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
