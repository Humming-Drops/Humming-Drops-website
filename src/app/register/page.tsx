import type { Metadata } from "next";
import { AuthSplit } from "@/components/auth/auth-split";
import { CustomerSignUpForm } from "@/components/auth/customer-sign-up-form";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register for your Humming Drops & MedCity Smiles subscription account.",
};

export default function RegisterPage() {
  return (
    <AuthSplit line="A good breakfast, at your door every morning">
      <CustomerSignUpForm />
    </AuthSplit>
  );
}
