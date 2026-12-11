import type { Metadata } from "next";
import { Cookies } from "@/content/legal/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "The cookies Humming Drops uses and the choices you have.",
};

export default function CookiePolicyPage() {
  return <Cookies />;
}
