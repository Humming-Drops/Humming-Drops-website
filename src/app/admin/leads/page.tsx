import type { Metadata } from "next";
import Link from "next/link";
import { leadRepository } from "@/lib/lead-storage";
import { listFollowUps } from "@/lib/lead-follow-ups";
import { hasPermission } from "@/lib/auth/server";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { LeadsClient, type LeadRow } from "./leads-client";

export default async function AdminLeadsPage() {
  if (!(await hasPermission("leads:read"))) {
    return (
      <div className="rounded-2xl border border-line-subtle bg-surface p-6 text-sm text-content-secondary">
        You don&apos;t have permission to view registrations.
      </div>
    );
  }

  const leads = await leadRepository.getAllLeads();
  const followUps = await listFollowUps();

  // Only what the follow-up team needs; never IP address / user agent.
  const rows: LeadRow[] = leads.map((lead) => ({
    id: lead.id,
    reference: lead.leadReferenceCode,
    planName: lead.planName,
    status: lead.status,
    createdAt: lead.createdAt,
    fullName: lead.customer.fullName,
    phone: lead.customer.phone,
    email: lead.customer.email,
    address: [
      lead.deliveryAddress?.flatNo,
      lead.deliveryAddress?.buildingName,
      lead.deliveryAddress?.streetAddress,
      lead.deliveryAddress?.area,
      lead.deliveryAddress?.pincode,
    ]
      .filter(Boolean)
      .join(", "),
    area: lead.deliveryAddress?.area ?? "",
    deliveryNotes: lead.deliveryAddress?.deliveryNotes ?? "",
    dietaryType: lead.dietaryPreferences?.dietaryType ?? "",
    allergies: lead.dietaryPreferences?.allergies ?? [],
    dietNotes: lead.dietaryPreferences?.notes ?? "",
    followStatus: followUps.get(lead.id)?.status ?? "new",
    followNotes: followUps.get(lead.id)?.notes ?? "",
    contactedAt: followUps.get(lead.id)?.contactedAt?.toISOString() ?? null,
  }));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Customer registrations"
        title="Leads"
        description={
          <p>
            Contact new registrations on WhatsApp or by phone. Once you have spoken to them, confirm, pause or cancel in{" "}
            <Link href="/admin/subscriptions" className="font-semibold text-brand-primary hover:underline">
              Subscriptions
            </Link>
            .
          </p>
        }
      />
      <LeadsClient rows={rows} />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Admin Leads",
};
