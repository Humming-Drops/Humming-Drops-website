import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/server";
import { PortalNav, type PortalNavItem } from "@/components/layout/portal-nav";

const DASHBOARD_NAV_ITEMS: PortalNavItem[] = [
  { label: "Overview", href: "/dashboard/overview" },
  { label: "Delivery Calendar & Pause", href: "/dashboard/delivery" },
  { label: "Health Vitals", href: "/dashboard/health", accent: "teal" },
  { label: "MedCity Smiles", href: "/dashboard/community", accent: "teal" },
  { label: "Settings & Subscription", href: "/dashboard/settings" },
];

export const metadata: Metadata = {
  title: "Subscriber Dashboard",
  description: "Manage your daily breakfast delivery, health vitals, and community access.",
};

// Every dashboard page reads the signed-in customer's own live data
// (subscription, payments, health vitals). Must never be statically
// prerendered -- see src/app/admin/layout.tsx for the same reasoning.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // First sign-in (no profiles row yet, created at /api/customer/me's
  // "profile" PATCH) sends every customer through onboarding before
  // they can reach any dashboard page. /onboarding itself isn't under
  // this layout, so it's never caught in this redirect.
  const current = await getCurrentUser();
  if (!current) {
    redirect("/login?session=expired");
  }
  if (!current.profile) {
    redirect("/onboarding");
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="max-w-[90rem] mx-auto w-full px-4 sm:px-8 py-8 sm:py-12 flex flex-col lg:flex-row gap-6 lg:gap-10 flex-1">
        {/* Responsive Sidebar / Pill Nav */}
        <PortalNav items={DASHBOARD_NAV_ITEMS} ariaLabel="Dashboard Navigation" />

        {/* Dynamic Section View. On mobile the page sits directly on the canvas
            (no outer card) so inner cards are not nested inside another card. */}
        <div className="flex-1 min-w-0 md:bg-white md:p-10 md:rounded-3xl">
          {children}
        </div>
      </div>
    </div>
  );
}
