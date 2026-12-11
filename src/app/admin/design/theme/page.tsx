import type { Metadata } from "next";
import { hasPermission } from "@/lib/auth/server";
import { getTheme } from "@/lib/theme-storage";
import { AdminNotice } from "@/components/admin/admin-ui";
import { ThemeForm } from "./theme-form";

export const metadata: Metadata = { title: "Admin Theme" };
export const dynamic = "force-dynamic";

export default async function ThemePage() {
  if (!(await hasPermission("content:publish"))) {
    return <AdminNotice>You need publishing rights to change the theme.</AdminNotice>;
  }
  return <ThemeForm initial={await getTheme()} />;
}
