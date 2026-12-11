import type { Metadata } from "next";
import { hasPermission } from "@/lib/auth/server";
import { getSiteText } from "@/lib/site-text-storage";
import { AdminNotice } from "@/components/admin/admin-ui";
import { SiteTextForm } from "./site-text-form";

export const metadata: Metadata = { title: "Admin Home Page Text" };

export default async function SiteTextPage() {
  if (!(await hasPermission("content:publish"))) {
    return <AdminNotice>You need publishing rights to edit the website text.</AdminNotice>;
  }
  return <SiteTextForm initial={await getSiteText()} />;
}
