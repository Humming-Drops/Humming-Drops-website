import type { Metadata } from "next";
import Link from "next/link";
import { leadRepository } from "@/lib/lead-storage";
import { listSubscriptionsForAdmin } from "@/lib/subscription-admin";
import { isDatabaseConfigured } from "@/lib/db";
import { hasPermission } from "@/lib/auth/server";
import { visibleAdminSections } from "@/lib/auth/admin-sections";
import { buildDailyOps, todayInIndia, type OpsSubscription } from "@/lib/admin-ops";
import { TodayBoard } from "@/components/admin/today-board";
import { AdminPageHeader, AdminSectionHeading, adminButton, adminCard } from "@/components/admin/admin-ui";

async function loadSubscriptions(): Promise<OpsSubscription[]> {
  const [leads, rows] = await Promise.all([
    leadRepository.getAllLeads(),
    isDatabaseConfigured() ? listSubscriptionsForAdmin() : Promise.resolve([]),
  ]);
  // Pause dates live on the subscription row; contact and diet details on the lead.
  const pauses = new Map(rows.map((r) => [r.subscription.leadReferenceCode, r.subscription]));

  return leads.map((lead) => {
    const subscription = pauses.get(lead.leadReferenceCode);
    const address = lead.deliveryAddress;
    const diet = lead.dietaryPreferences;
    return {
      id: lead.id,
      reference: lead.leadReferenceCode,
      status: lead.status,
      name: lead.customer.fullName,
      phone: lead.customer.phone,
      planName: lead.planName,
      monthlyPriceINR: lead.monthlyPriceINR,
      createdAt: lead.createdAt,
      pauseStart: subscription?.pauseStart ?? null,
      pauseEnd: subscription?.pauseEnd ?? null,
      address: [address?.flatNo, address?.buildingName, address?.streetAddress, address?.area, address?.pincode]
        .filter(Boolean)
        .join(", "),
      area: address?.area ?? "",
      diet: [diet?.allergies?.length ? `Allergies: ${diet.allergies.join(", ")}` : "", diet?.notes ?? ""]
        .filter(Boolean)
        .join(". "),
      deliveryNotes: address?.deliveryNotes ?? "",
    };
  });
}

export default async function AdminOverviewPage() {
  const [canReadLeads, canManage] = await Promise.all([hasPermission("leads:read"), hasPermission("subscriptions:manage")]);
  const shortcuts = (await visibleAdminSections(hasPermission)).filter((s) => s.action);
  const today = todayInIndia();
  const ops = canReadLeads ? buildDailyOps(await loadSubscriptions(), today) : null;

  const metrics = ops
    ? [
        ["To confirm", String(ops.toConfirm.length)],
        ["Delivering today", String(ops.deliveries.length)],
        ["Paused today", String(ops.pausedToday.length)],
        ["Monthly value of members", `₹${ops.monthlyValueINR.toLocaleString("en-IN")}`],
      ]
    : [];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Today"
        description={
          <p>
            {new Date(`${today}T00:00:00Z`).toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              timeZone: "UTC",
            })}
          </p>
        }
      />

      {ops && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {metrics.map(([label, value]) => (
              <div key={label} className={`${adminCard} p-4 sm:p-5`}>
                <p className="text-xs font-semibold text-content-secondary">{label}</p>
                <p className="mt-2 font-display text-2xl tabular-nums text-content-primary sm:text-3xl">{value}</p>
              </div>
            ))}
          </div>
          <TodayBoard
            today={today}
            isSunday={ops.isSunday}
            toConfirm={ops.toConfirm}
            pauseEnded={ops.pauseEnded}
            deliveries={ops.deliveries}
            canManage={canManage}
          />
        </>
      )}

      <div className={`${adminCard} p-4 sm:p-6`}>
        <AdminSectionHeading>Shortcuts</AdminSectionHeading>
        <div className="mt-4 flex flex-wrap gap-3">
          {shortcuts.map((s) => (
            <Link key={s.href} href={s.href} className={adminButton("secondary")}>
              {s.action}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Admin Overview",
};
