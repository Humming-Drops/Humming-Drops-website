"use client";

import React, { useState, useTransition, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useUser, useAuth } from "@/lib/auth/client";
import {
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  User,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Copy,
  Sparkles,
  Leaf,
  Info,
  Plus,
  Loader2,
} from "lucide-react";
import { OFFICIAL_PLANS, PlanTier } from "@/types/plans";
import { DIETARY_TYPE_LABELS, type DietaryType } from "@/types/subscription";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";
import { isValidPlanTier } from "@/lib/auth-redirects";
import { normalizePhone, isValidIndianPhone } from "@/lib/sanitization";
import { cn } from "@/lib/utils";
import {
  FieldIcon,
  authButtonClass,
  authFieldErrorClass,
  authHintClass,
  authInputClass,
  authInputWithIconClass,
  authLabelClass,
} from "@/components/auth/auth-shell";

interface ConfirmationData {
  leadReferenceCode: string;
  status: string;
  hasActivePerks: boolean;
  plan: {
    id: string;
    name: string;
    monthlyPriceINR: number;
  };
  customer: {
    fullName: string;
    phone: string;
    email: string;
  };
  deliveryAddress: {
    flatNo: string;
    buildingName: string;
    streetAddress: string;
    area: string;
    city: string;
    pincode: string;
    deliveryNotes?: string;
  };
  dietaryPreferences: {
    dietaryType: DietaryType;
    allergies: string[];
    notes?: string;
  };
  whatsappRedirectUrl: string;
  createdAt: string;
}

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const COMMON_ALLERGIES = [
  "Peanuts & Tree Nuts",
  "Dairy / Lactose",
  "Gluten / Wheat",
  "Eggs",
  "Soy",
  "Sesame",
];

function SubscribeFormContent() {
  const searchParams = useSearchParams();
  const { user, isLoaded: isUserLoaded } = useUser();
  const { isSignedIn } = useAuth();

  const planParam = searchParams.get("plan");
  const initialPlan: PlanTier | null = isValidPlanTier(planParam) ? planParam : null;
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isPending, startTransition] = useTransition();

  const [selectedPlanId, setSelectedPlanId] = useState<PlanTier | null>(initialPlan);

  // Synchronize plan selection if query parameter changes dynamically
  useEffect(() => {
    const currentPlan = searchParams.get("plan");
    if (isValidPlanTier(currentPlan)) {
      setSelectedPlanId(currentPlan);
    }
  }, [searchParams]);

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
  });

  // Prefill authenticated customer information once. A ref (not "is the
  // field empty?") decides, so a customer can clear the name and retype it
  // without it springing back.
  const prefilledFromAccount = React.useRef(false);
  useEffect(() => {
    if (!isUserLoaded || !user || prefilledFromAccount.current) return;
    prefilledFromAccount.current = true;

    setCustomer((prev) => {
      const derivedFullName =
        user.fullName ||
        `${user.firstName || ""} ${user.lastName || ""}`.trim();
      const primaryEmail =
        user.primaryEmailAddress?.emailAddress || "";

      const updatedFullName =
        prev.fullName.trim() !== "" ? prev.fullName : derivedFullName;
      const updatedEmail =
        prev.email.trim() !== "" ? prev.email : primaryEmail;

      if (updatedFullName === prev.fullName && updatedEmail === prev.email) {
        return prev;
      }

      return {
        ...prev,
        fullName: updatedFullName,
        email: updatedEmail,
      };
    });
  }, [isUserLoaded, user]);

  // Prefill the saved phone number from the customer profile (not exposed by useUser).
  useEffect(() => {
    if (!isSignedIn) return;
    let cancelled = false;
    fetch("/api/customer/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const phone: string | null | undefined = data?.user?.phone ?? data?.user?.profile?.phone;
        if (!cancelled && phone) {
          setCustomer((prev) => (prev.phone.trim() ? prev : { ...prev, phone }));
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isSignedIn]);

  const accountEmail = user?.primaryEmailAddress?.emailAddress || "";
  const emailLocked = Boolean(isSignedIn && accountEmail);

  const submitErrorRef = React.useRef<HTMLDivElement | null>(null);

  const [deliveryAddress, setDeliveryAddress] = useState({
    flatNo: "",
    buildingName: "",
    streetAddress: "",
    area: "",
    city: "Bangalore",
    pincode: "",
    deliveryNotes: "",
  });

  const [dietaryPreferences, setDietaryPreferences] = useState<{
    dietaryType: DietaryType;
    allergies: string[];
    notes: string;
  }>({
    dietaryType: "standard",
    allergies: [],
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmationData, setConfirmationData] = useState<ConfirmationData | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (submitError) submitErrorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [submitError]);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!selectedPlanId || !OFFICIAL_PLANS[selectedPlanId]) {
        newErrors.plan = "Please select a subscription plan.";
      }
    } else if (step === 2) {
      if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
        newErrors.fullName = "Please enter your full name (minimum 2 characters).";
      }
      if (!isValidIndianPhone(normalizePhone(customer.phone))) {
        newErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
      }
      const effectiveEmail = (emailLocked ? accountEmail : customer.email).trim();
      if (!effectiveEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(effectiveEmail)) {
        newErrors.email = "Please enter a valid email address.";
      }
    } else if (step === 3) {
      if (!deliveryAddress.flatNo.trim()) {
        newErrors.flatNo = "Flat / Apartment number is required.";
      }
      if (!deliveryAddress.buildingName.trim()) {
        newErrors.buildingName = "Building or society name is required.";
      }
      if (!deliveryAddress.streetAddress.trim()) {
        newErrors.streetAddress = "Street address is required.";
      }
      if (!deliveryAddress.area.trim()) {
        newErrors.area = "Area or neighborhood is required.";
      }
      if (!/^[1-9][0-9]{5}$/.test(deliveryAddress.pincode.trim())) {
        newErrors.pincode = "Please enter a valid 6-digit postal pincode.";
      }
    }

    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      // Move focus to the first problem so keyboard and screen-reader users
      // land on it instead of hearing every alert at once.
      requestAnimationFrame(() => {
        const target =
          document.getElementById(firstInvalid) ??
          document.querySelector<HTMLElement>(`[data-error-anchor="${firstInvalid}"]`);
        target?.focus();
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    return Object.keys(newErrors).length === 0;
  };

  const pincodeOutsideBangalore =
    /^[1-9][0-9]{5}$/.test(deliveryAddress.pincode.trim()) && !deliveryAddress.pincode.trim().startsWith("56");

  const reviewOpenedAt = React.useRef(0);

  const handleNext = () => {
    if (currentStep === 1 && !isSignedIn) return;
    if (validateStep(currentStep)) {
      setSubmitError(null);
      if (currentStep === 4) reviewOpenedAt.current = Date.now();
      setCurrentStep((prev) => Math.min(prev + 1, 5) as 1 | 2 | 3 | 4 | 5);
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3 | 4 | 5);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const toggleAllergy = (allergy: string) => {
    setDietaryPreferences((prev) => {
      const exists = prev.allergies.includes(allergy);
      return {
        ...prev,
        allergies: exists ? prev.allergies.filter((a) => a !== allergy) : [...prev.allergies, allergy],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Implicit submission (e.g. Enter key) must never skip the Review step.
    if (currentStep < 5) {
      handleNext();
      return;
    }
    // A submit fired within the same click that opened the Review step is not a real submit.
    if (Date.now() - reviewOpenedAt.current < 600) return;
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      setSubmitError("Please complete all required fields before submitting.");
      return;
    }

    setSubmitError(null);
    if (!selectedPlanId) return;

    startTransition(async () => {
      try {
        const payload = {
          planId: selectedPlanId,
          customer: {
            fullName: customer.fullName.trim(),
            phone: customer.phone.trim(),
            email: (emailLocked ? accountEmail : customer.email).trim(),
          },
          deliveryAddress: {
            flatNo: deliveryAddress.flatNo.trim(),
            buildingName: deliveryAddress.buildingName.trim(),
            streetAddress: deliveryAddress.streetAddress.trim(),
            area: deliveryAddress.area.trim(),
            city: "Bangalore",
            pincode: deliveryAddress.pincode.trim(),
            deliveryNotes: deliveryAddress.deliveryNotes.trim() || undefined,
          },
          dietaryPreferences: {
            dietaryType: dietaryPreferences.dietaryType,
            allergies: dietaryPreferences.allergies,
            notes: dietaryPreferences.notes.trim() || undefined,
          },
        };

        const res = await fetch("/api/subscriptions/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to submit subscription registration.");
        }

        setConfirmationData(data);
        window.scrollTo({ top: 80, behavior: "smooth" });
      } catch (err: any) {
        setSubmitError(err.message || "An unexpected error occurred. Please try again.");
      }
    });
  };

  const handleCopyReference = () => {
    if (confirmationData?.leadReferenceCode) {
      navigator.clipboard.writeText(confirmationData.leadReferenceCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  const activePlan = selectedPlanId ? OFFICIAL_PLANS[selectedPlanId] : null;
  if (confirmationData) {
    return (
      <div className="min-h-screen bg-canvas py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <Card className="border-forest-900/10 shadow-lg bg-white overflow-hidden text-center p-8 sm:p-10 space-y-6">
            <div className="w-16 h-16 rounded-full bg-forest-50 border-2 border-forest-900/20 text-forest-800 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9 text-forest-700" />
            </div>

            <div className="space-y-2">
              <Badge variant="warning" size="md">
                Registration Received · Pending Confirmation
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 font-display">
                Welcome to Humming Drops!
              </h1>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                Thank you, <strong className="text-stone-800">{confirmationData.customer.fullName}</strong>. Your breakfast plan registration has been received by the Humming Drops team.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-forest-50/60 border border-forest-900/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div>
                <span className="text-xs font-semibold text-forest-800 block">
                  Lead Reference Code
                </span>
                <span className="font-mono text-xl font-extrabold text-forest-900 tracking-wider">
                  {confirmationData.leadReferenceCode}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyReference}
                className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 min-h-[44px] rounded-xl bg-white border border-forest-900/20 text-forest-900 hover:bg-forest-50 transition-colors shadow-sm"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span aria-live="polite">{copiedRef ? "Copied!" : "Copy code"}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs text-left flex items-start gap-3">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block mb-0.5">Registration Status: Not Yet Active</strong>
                Per our Bangalore delivery policy, subscriptions start only after our coordinator confirms your morning delivery route and time slot. No payment was charged today.
              </div>
            </div>

            <div className="border-t border-stone-100 pt-6 text-left space-y-3 text-xs text-stone-700">
              <h3 className="font-bold text-sm text-stone-900 font-display">Registration Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-stone-50 p-4 rounded-xl border border-stone-200/60">
                <div>
                  <span className="text-stone-500 block text-xs font-semibold">Selected Plan</span>
                  <span className="font-bold text-forest-900 text-sm">
                    {confirmationData.plan.name} Plan
                  </span>
                  <span className="text-stone-500 block">{inr(confirmationData.plan.monthlyPriceINR)}/month</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-xs font-semibold">Contact Phone</span>
                  <span className="font-semibold text-stone-800">{confirmationData.customer.phone}</span>
                  <span className="text-stone-500 block truncate">{confirmationData.customer.email}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-stone-500 block text-xs font-semibold">Delivery Destination</span>
                  <span className="font-medium text-stone-800">
                    {confirmationData.deliveryAddress.flatNo}, {confirmationData.deliveryAddress.buildingName},{" "}
                    {confirmationData.deliveryAddress.streetAddress}, {confirmationData.deliveryAddress.area},{" "}
                    {confirmationData.deliveryAddress.city ? `${confirmationData.deliveryAddress.city} ` : ""}
                    {confirmationData.deliveryAddress.pincode}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={confirmationData.whatsappRedirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0E7A3E] hover:bg-[#0B6A35] text-white font-bold text-sm shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Chat with the team on WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className={authHintClass}>
                Official coordinator helpline: <strong>+91 {OFFICIAL_CONTACT.phone}</strong> · Kitchen: {OFFICIAL_CONTACT.kitchenLocation}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/dashboard/overview"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full border border-forest-900/20 text-sm font-semibold text-forest-900 hover:bg-forest-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
              >
                Go to my dashboard
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-forest-800 hover:text-forest-900 underline-offset-4 hover:underline rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Return to homepage
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-canvas py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 bg-forest-50 px-3.5 py-1 rounded-full border border-forest-900/10">
            <Sparkles className="w-3.5 h-3.5 text-forest-600" />
            <span>Breakfast Plan Registration</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-900 font-display tracking-tight">
            Begin Your Morning Habit
          </h1>
          <p className="text-sm text-stone-600 max-w-lg mx-auto">
            A freshly prepared breakfast bowl or oats meal, delivered every morning from Berrybeats Cafe,
            Bangalore (closed Sundays), with MedCity Smiles and a free monthly health checkup.
          </p>
        </div>

        <nav aria-label="Onboarding Progress" className="bg-white p-3 sm:p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <ol className="grid grid-cols-5 gap-1 sm:gap-2 text-center text-xs font-semibold">
            {[
              { step: 1, label: "Plan" },
              { step: 2, label: "Contact" },
              { step: 3, label: "Address" },
              { step: 4, label: "Diet" },
              { step: 5, label: "Review" },
            ].map(({ step, label }) => {
              const isCurrent = currentStep === step;
              const isCompleted = currentStep > step;
              return (
                <li
                  key={step}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-1.5 rounded-xl transition-colors ${
                    isCurrent
                      ? "bg-forest-50 text-forest-900 font-bold border border-forest-900/20"
                      : isCompleted
                      ? "text-forest-800"
                      : "text-stone-600"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isCurrent
                        ? "bg-forest-900 text-white"
                        : isCompleted
                        ? "bg-forest-800 text-white"
                        : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3 h-3" /> : step}
                  </span>
                  <span className="text-[11px] sm:text-xs">
                    {label}
                    {isCompleted ? <span className="sr-only"> (done)</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        <Card className="bg-white border-stone-200 shadow-md p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate>
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-forest-800">
                    Step 1 of 5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    Select Your Monthly Plan
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    Choose the subscription tier that best fits your morning routine.
                  </p>
                </div>

                {!isSignedIn && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-forest-200 bg-forest-50/40 px-4 py-3 text-xs text-forest-900">
                    <Info className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <p>
                      Feel free to browse plans without an account. You&apos;ll need to sign in
                      before we collect any of your details — we won&apos;t ask for anything
                      until then.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 rounded-2xl focus:outline-none" data-error-anchor="plan" tabIndex={-1}>
                  <button
                    type="button"
                    aria-pressed={selectedPlanId === "standard"}
                    onClick={() => setSelectedPlanId("standard")}
                    className={`text-left relative p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ${
                      selectedPlanId === "standard"
                        ? "border-forest-900 bg-forest-50/20 shadow-md ring-2 ring-forest-900/10"
                        : "border-stone-200 hover:border-stone-300 bg-white"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <h3 className="font-bold text-base text-forest-900">
                          {OFFICIAL_PLANS.standard.name} Plan
                        </h3>
                        <span className="font-extrabold text-forest-900 text-lg shrink-0">
                          {inr(OFFICIAL_PLANS.standard.monthlyPriceINR)}
                          <span className="text-xs text-stone-500 font-normal">/mo</span>
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {OFFICIAL_PLANS.standard.tagline}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-stone-700 border-t border-stone-100 pt-3">
                      {OFFICIAL_PLANS.standard.mealInclusions.map((inc, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                          <span>{inc.title} ({inc.frequency})</span>
                        </li>
                      ))}
                      <li className="flex items-center gap-2 text-forest-800 font-medium">
                        <Check className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                        <span>Free MedCity Smiles Membership &amp; Monthly Health Checkup</span>
                      </li>
                    </ul>
                  </button>

                  <button
                    type="button"
                    aria-pressed={selectedPlanId === "premium"}
                    onClick={() => setSelectedPlanId("premium")}
                    className={`text-left relative p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ${
                      selectedPlanId === "premium"
                        ? "border-forest-900 bg-forest-50/30 shadow-md ring-2 ring-forest-900/15"
                        : "border-stone-200 hover:border-stone-300 bg-white"
                    }`}
                  >
                    <div className="absolute -top-3 right-4">
                      <span className="bg-forest-900 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                        Client Favorite
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <h3 className="font-bold text-base text-forest-900">
                          {OFFICIAL_PLANS.premium.name} Plan
                        </h3>
                        <span className="font-extrabold text-forest-900 text-lg shrink-0">
                          {inr(OFFICIAL_PLANS.premium.monthlyPriceINR)}
                          <span className="text-xs text-stone-500 font-normal">/mo</span>
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {OFFICIAL_PLANS.premium.tagline}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-stone-700 border-t border-stone-100 pt-3">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                        <span>Everything in Standard</span>
                      </li>
                      <li className="flex items-center gap-2 text-forest-900 font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Special Healthy Juice Drops by CARE by Berrybeats</span>
                      </li>
                      <li className="flex items-center gap-2 text-forest-900 font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>Exclusive MedCity Labs Package Discounts</span>
                      </li>
                    </ul>
                  </button>
                </div>
                {errors.plan && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    {errors.plan}
                  </p>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-forest-800">
                    Step 2 of 5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    Your Contact Details
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    We will use this phone number for your morning delivery WhatsApp coordination.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div>
                    <label htmlFor="fullName" className={authLabelClass}>
                      Full Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <FieldIcon>
                        <User className="w-4 h-4" aria-hidden="true" />
                      </FieldIcon>
                      <input
                        id="fullName"
                        aria-invalid={errors.fullName ? true : undefined}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="e.g. Aditi Rao"
                        className={cn(authInputClass, authInputWithIconClass)}
                      />
                    </div>
                    {errors.fullName && <p id="fullName-error" role="alert" className={authFieldErrorClass}>{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className={authLabelClass}>
                      WhatsApp Mobile Number <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-[#E2ECE4] bg-stone-50 text-stone-600 text-sm font-semibold">
                        +91
                      </span>
                      <input
                        id="phone"
                        aria-invalid={errors.phone ? true : undefined}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        type="tel"
                        required
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="98765 43210"
                        className={cn(authInputClass, "rounded-l-none")}
                      />
                    </div>
                    {errors.phone ? (
                      <p id="phone-error" role="alert" className={authFieldErrorClass}>{errors.phone}</p>
                    ) : (
                      <p className={authHintClass}>
                        10-digit Indian mobile number for daily delivery updates.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={authLabelClass}>
                      Email Address <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <FieldIcon>
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </FieldIcon>
                      <input
                        id="email"
                        aria-invalid={errors.email ? true : undefined}
                        type="email"
                        required
                        value={emailLocked ? accountEmail : customer.email}
                        readOnly={emailLocked}
                        aria-describedby={errors.email ? "email-error" : "email-help"}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        placeholder="aditi@example.com"
                        className={cn(authInputClass, authInputWithIconClass)}
                      />
                    </div>
                    {errors.email ? (
                      <p id="email-error" role="alert" className={authFieldErrorClass}>{errors.email}</p>
                    ) : (
                      <p id="email-help" className={authHintClass}>
                        {emailLocked
                          ? "This is your account email. Registrations are linked to it."
                          : "Use the email you signed in with."}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-forest-800">
                    Step 3 of 5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    Doorstep Delivery Address
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    Delivery availability for your pincode is confirmed by our team after you register.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label htmlFor="flatNo" className={authLabelClass}>
                      Flat / Door / Apt No. <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="flatNo"
                      aria-invalid={errors.flatNo ? true : undefined}
                      aria-describedby={errors.flatNo ? "flatNo-error" : undefined}
                      type="text"
                      required
                      value={deliveryAddress.flatNo}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, flatNo: e.target.value })}
                      placeholder="e.g. Apt 402, Block B"
                      className={authInputClass}
                    />
                    {errors.flatNo && <p id="flatNo-error" role="alert" className={authFieldErrorClass}>{errors.flatNo}</p>}
                  </div>

                  <div>
                    <label htmlFor="buildingName" className={authLabelClass}>
                      Building / Society Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="buildingName"
                      aria-invalid={errors.buildingName ? true : undefined}
                      aria-describedby={errors.buildingName ? "buildingName-error" : undefined}
                      type="text"
                      required
                      value={deliveryAddress.buildingName}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, buildingName: e.target.value })}
                      placeholder="e.g. Prestige Greenwoods"
                      className={authInputClass}
                    />
                    {errors.buildingName && <p id="buildingName-error" role="alert" className={authFieldErrorClass}>{errors.buildingName}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="streetAddress" className={authLabelClass}>
                      Street Address / Road <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="streetAddress"
                      aria-invalid={errors.streetAddress ? true : undefined}
                      aria-describedby={errors.streetAddress ? "streetAddress-error" : undefined}
                      type="text"
                      required
                      value={deliveryAddress.streetAddress}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, streetAddress: e.target.value })}
                      placeholder="e.g. 14th Main, 5th Cross, Near Sony World Signal"
                      className={authInputClass}
                    />
                    {errors.streetAddress && <p id="streetAddress-error" role="alert" className={authFieldErrorClass}>{errors.streetAddress}</p>}
                  </div>

                  <div>
                    <label htmlFor="area" className={authLabelClass}>
                      Area / Neighborhood <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="area"
                      aria-invalid={errors.area ? true : undefined}
                      aria-describedby={errors.area ? "area-error" : undefined}
                      type="text"
                      required
                      value={deliveryAddress.area}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, area: e.target.value })}
                      placeholder="e.g. Koramangala, Indiranagar, HSR"
                      className={authInputClass}
                    />
                    {errors.area && <p id="area-error" role="alert" className={authFieldErrorClass}>{errors.area}</p>}
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span id="city-label" className={authLabelClass}>
                          City
                        </span>
                        <div
                          aria-labelledby="city-label"
                          className="h-12 px-4 text-base sm:text-sm rounded-xl border border-[#E2ECE4] bg-stone-50 text-stone-700 font-semibold flex items-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-forest-700" aria-hidden="true" />
                          <span>Bangalore</span>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="pincode" className={authLabelClass}>
                          Pincode <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="pincode"
                          aria-invalid={errors.pincode ? true : undefined}
                          aria-describedby={errors.pincode ? "pincode-error" : pincodeOutsideBangalore ? "pincode-note" : undefined}
                          type="text"
                          maxLength={6}
                          required
                          value={deliveryAddress.pincode}
                          onChange={(e) => setDeliveryAddress({ ...deliveryAddress, pincode: e.target.value })}
                          placeholder="e.g. 560034"
                          inputMode="numeric"
                          className={authInputClass}
                        />
                      </div>
                    </div>
                    {errors.pincode && <p id="pincode-error" role="alert" className={authFieldErrorClass}>{errors.pincode}</p>}
                    {!errors.pincode && pincodeOutsideBangalore && (
                      <p id="pincode-note" className="mt-1.5 text-xs font-medium text-amber-800">
                        This doesn&apos;t look like a Bangalore pincode. You can still register — our team will tell you on WhatsApp whether we deliver there.
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="deliveryNotes" className={authLabelClass}>
                      Optional Morning Delivery Notes
                    </label>
                    <input
                      id="deliveryNotes"
                      type="text"
                      value={deliveryAddress.deliveryNotes}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, deliveryNotes: e.target.value })}
                      placeholder="e.g. Leave with building security / Ring bell twice"
                      className={authInputClass}
                    />
                    <p className={authHintClass}>
                      Specific gate instructions or door drop preferences.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-forest-800">
                    Step 4 of 5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    Dietary &amp; Health Preferences
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    Tell us about allergies or dietary preferences. Our team will confirm what can be accommodated.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <p id="diet-style-label" className={authLabelClass}>Dietary Style</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-labelledby="diet-style-label">
                    {[
                      {
                        id: "standard" as DietaryType,
                        name: DIETARY_TYPE_LABELS.standard,
                        desc: "The regular Humming Drops breakfast menu.",
                      },
                      {
                        id: "vegan" as DietaryType,
                        name: DIETARY_TYPE_LABELS.vegan,
                        desc: "Preference only — our team confirms availability on WhatsApp.",
                      },
                      {
                        id: "pure_fruit" as DietaryType,
                        // DB enum value kept as "pure_fruit" for existing leads; shown as "Other".
                        name: DIETARY_TYPE_LABELS.pure_fruit,
                        desc: "Describe it in the notes below — our team confirms on WhatsApp.",
                      },
                    ].map((style, index, all) => (
                      <button
                        type="button"
                        key={style.id}
                        id={`diet-${style.id}`}
                        role="radio"
                        aria-checked={dietaryPreferences.dietaryType === style.id}
                        // Radio-group keyboard pattern: one Tab stop, arrow keys move the choice.
                        tabIndex={dietaryPreferences.dietaryType === style.id ? 0 : -1}
                        onKeyDown={(e) => {
                          const step =
                            e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                          if (!step) return;
                          e.preventDefault();
                          const next = all[(index + step + all.length) % all.length];
                          setDietaryPreferences((prev) => ({ ...prev, dietaryType: next.id }));
                          document.getElementById(`diet-${next.id}`)?.focus();
                        }}
                        onClick={() => setDietaryPreferences({ ...dietaryPreferences, dietaryType: style.id })}
                        className={`text-left p-4 rounded-xl border-2 cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ${
                          dietaryPreferences.dietaryType === style.id
                            ? "border-forest-900 bg-forest-50/30 shadow-sm"
                            : "border-stone-200 hover:border-stone-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-forest-900">{style.name}</span>
                          {dietaryPreferences.dietaryType === style.id && (
                            <Check className="w-3.5 h-3.5 text-forest-800" />
                          )}
                        </div>
                        <p className="text-xs text-stone-500 leading-snug">{style.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p id="allergies-label" className={authLabelClass}>
                    Allergies or Intolerances (Select all that apply)
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby="allergies-label">
                    {COMMON_ALLERGIES.map((allergy) => {
                      const isSelected = dietaryPreferences.allergies.includes(allergy);
                      return (
                        <button
                          key={allergy}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleAllergy(allergy)}
                          className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 min-h-[44px] rounded-full border font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ${
                            isSelected
                              ? "bg-forest-900 text-white border-forest-900 shadow-xs"
                              : "bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300"
                          }`}
                        >
                          <span>{allergy}</span>
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="dietNotes" className={authLabelClass}>
                    Additional Dietary Notes
                  </label>
                  <textarea
                    id="dietNotes"
                    rows={3}
                    value={dietaryPreferences.notes}
                    onChange={(e) => setDietaryPreferences({ ...dietaryPreferences, notes: e.target.value })}
                    placeholder="e.g. Less spicy please, no nuts, low salt"
                    className={cn(authInputClass, "h-auto py-3 leading-relaxed")}
                  />
                </div>
              </div>
            )}
            {currentStep === 5 && activePlan && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-forest-800">
                    Step 5 of 5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                    Review Your Subscription
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    Confirm your details. Once submitted, our coordinator will connect via WhatsApp to schedule your deliveries.
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600">
                    By submitting, you agree to our{" "}
                    <Link
                      href="/terms"
                      target="_blank"
                      className="font-semibold text-forest-800 underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    >
                      Terms &amp; Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/refund-policy"
                      target="_blank"
                      className="font-semibold text-forest-800 underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    >
                      Refund &amp; Pause Policy
                    </Link>
                    . Confirmed subscription payments are non-refundable; pauses can be requested instead.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-forest-50/50 border border-forest-900/20 space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-forest-900/10">
                    <div>
                      <span className="font-extrabold text-base text-forest-900">
                        {activePlan.name} Plan (Monthly)
                      </span>
                      <span className="text-xs text-stone-500 block">
                        Monthly breakfast plan subscription
                      </span>
                    </div>
                    <span className="text-xl font-extrabold text-forest-900 tabular-nums">
                      {inr(activePlan.monthlyPriceINR)}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>Monthly Subscription Fee:</span>
                      <span className="font-bold text-stone-800">{inr(activePlan.monthlyPriceINR)}</span>
                    </div>
                    <div className="flex justify-between text-forest-800">
                      <span>Morning Delivery Fee:</span>
                      <span className="font-bold">FREE (Complimentary)</span>
                    </div>
                    <div className="flex justify-between text-teal-800">
                      <span>MedCity Smiles Membership &amp; Monthly Health Checkup:</span>
                      <span className="font-bold">Included Free</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-forest-900/10 text-sm font-extrabold text-forest-950">
                      <span>Plan price:</span>
                      <span className="text-base tabular-nums">{inr(activePlan.monthlyPriceINR)} / month</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-stone-500">Contact</span>
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="-my-2 -mr-2 px-3 py-2 min-h-[44px] text-sm font-semibold text-forest-800 hover:underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
                      >
                        Edit<span className="sr-only"> contact details</span>
                      </button>
                    </div>
                    <p className="font-bold text-stone-900 truncate">{customer.fullName || "—"}</p>
                    <p className="text-stone-600">{customer.phone || "—"}</p>
                    <p className="text-stone-500 truncate">{customer.email || "—"}</p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-stone-500">Delivery</span>
                      <button
                        type="button"
                        onClick={() => setCurrentStep(3)}
                        className="-my-2 -mr-2 px-3 py-2 min-h-[44px] text-sm font-semibold text-forest-800 hover:underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
                      >
                        Edit<span className="sr-only"> delivery address</span>
                      </button>
                    </div>
                    <p className="font-bold text-stone-900 truncate">
                      {deliveryAddress.buildingName || "—"}
                    </p>
                    <p className="text-stone-600 line-clamp-2">
                      {deliveryAddress.flatNo}, {deliveryAddress.streetAddress}, {deliveryAddress.area}, {deliveryAddress.city} {deliveryAddress.pincode}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-stone-500">Diet Style</span>
                      <button
                        type="button"
                        onClick={() => setCurrentStep(4)}
                        className="-my-2 -mr-2 px-3 py-2 min-h-[44px] text-sm font-semibold text-forest-800 hover:underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
                      >
                        Edit<span className="sr-only"> diet preferences</span>
                      </button>
                    </div>
                    <p className="font-bold text-stone-900">
                      {DIETARY_TYPE_LABELS[dietaryPreferences.dietaryType]}
                    </p>
                    <p className="text-stone-600 line-clamp-2">
                      Allergies: {dietaryPreferences.allergies.length ? dietaryPreferences.allergies.join(", ") : "None reported"}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-bold block">Registration with team confirmation</span>
                    <p className="text-amber-800 leading-relaxed">
                      No card charge today. Upon submission, you will receive a reference tracking code and a one-click WhatsApp link to coordinate delivery start date with our team at Berrybeats Cafe.
                    </p>
                  </div>
                </div>

                {submitError && (
                  <div
                    ref={submitErrorRef}
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block">Submission Error:</strong>
                      <span>{submitError}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-8 border-t border-stone-100 mt-6">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isPending}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl text-sm font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
                </button>
              ) : (
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl text-sm font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Cancel &amp; Return
                </Link>
              )}

              {currentStep === 1 && !isSignedIn ? (
                <Button
                  key="signin-btn"
                  type="button"
                  brand="humming"
                  variant="primary"
                  size="md"
                  asChild
                  className={cn(authButtonClass, "sm:w-auto px-6")}
                >
                  <Link href={`/login?redirect_url=${encodeURIComponent(`/subscribe?plan=${selectedPlanId}`)}`}>
                    <span>Sign in to continue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : currentStep < 5 ? (
                <Button
                  key="continue-btn"
                  type="button"
                  onClick={handleNext}
                  brand="humming"
                  variant="primary"
                  size="md"
                  className={cn(authButtonClass, "sm:w-auto px-6")}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  key="submit-btn"
                  type="submit"
                  disabled={isPending}
                  isLoading={isPending}
                  brand="humming"
                  variant="primary"
                  size="lg"
                  className={cn(authButtonClass, "sm:w-auto px-6 h-auto min-h-12 py-3")}
                >
                  <span>Submit Registration &amp; Connect on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function SubscribePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center space-y-3">
            <Loader2 className="mx-auto w-6 h-6 animate-spin text-forest-700" aria-hidden="true" />
            <p className="text-sm font-medium text-stone-500">Loading subscription form…</p>
          </div>
        </div>
      }
    >
      <SubscribeFormContent />
    </Suspense>
  );
}
