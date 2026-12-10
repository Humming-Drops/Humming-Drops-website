import type { Metadata } from "next";
import { AuthSplit } from "@/components/auth/auth-split";
import { CustomerSignInForm } from "@/components/auth/customer-sign-in-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Humming Drops subscriber account to manage morning deliveries and health vitals.",
};

export default function LoginPage() {
  return (
    <AuthSplit line="Your breakfast, your deliveries, your health checks">
      <CustomerSignInForm />
    </AuthSplit>
  );
}
