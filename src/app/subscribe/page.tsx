"use client";

import React, { useState, useTransition, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useUser, useAuth } from "@/lib/auth/client";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Plus,
  Loader2,
} from "lucide-react";
import { OFFICIAL_PLANS, PlanTier } from "@/types/plans";
import { DIETARY_TYPE_LABELS, type DietaryType } from "@/types/subscription";
import { Button } from "@/components/ui/button";
import { OFFICIAL_CONTACT } from "@/lib/checkout-config";
import { isValidPlanTier } from "@/lib/auth-redirects";
import { normalizePhone, isValidIndianPhone } from "@/lib/sanitization";
import { cn } from "@/lib/utils";
import {
  authButtonClass,
  authFieldErrorClass,
  authHintClass,
  authInputClass,
  authLabelClass,
} from "@/components/auth/auth-shell";
import { PolicyLink } from "@/components/layout/policy-link";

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
    const { customer: who, deliveryAddress: to, plan, leadReferenceCode } = confirmationData;
    return (
      <div className="flex-1 bg-paper px-5 py-12 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-xl">
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.05] text-ink">
            Thank you, {who.fullName.split(" ")[0]}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-body">
            We have your registration. It is not active yet: our team will confirm your start date on WhatsApp. Nothing
            has been charged.
          </p>

          <dl className="mt-8 border-t border-rule">
            <div className="flex items-center justify-between gap-4 border-b border-rule py-4">
              <div>
                <dt className="text-sm text-content-muted">Reference</dt>
                <dd className="font-mono text-lg font-semibold text-ink">{leadReferenceCode}</dd>
              </div>
              <button type="button" onClick={handleCopyReference} className="btn-line !min-h-[44px] !px-4">
                <span aria-live="polite">{copiedRef ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="border-b border-rule py-4">
              <dt className="text-sm text-content-muted">Plan</dt>
              <dd className="text-ink">
                {plan.name}, {inr(plan.monthlyPriceINR)} a month
              </dd>
            </div>
            <div className="border-b border-rule py-4">
              <dt className="text-sm text-content-muted">Delivery to</dt>
              <dd className="text-ink">
                {[to.flatNo, to.buildingName, to.streetAddress, to.area, `${to.city || ""} ${to.pincode}`.trim()].filter(Boolean).join(", ")}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={confirmationData.whatsappRedirectUrl} target="_blank" rel="noopener noreferrer" className="btn-papaya">
              Message us on WhatsApp
            </a>
            <Link href="/dashboard/overview" className="btn-line">
              Go to my dashboard
            </Link>
          </div>
          <p className="mt-4 text-sm text-content-muted">Or call +91 {OFFICIAL_CONTACT.phone}.</p>
        </div>
      </div>
    );
  }
  const chosen = selectedPlanId ? OFFICIAL_PLANS[selectedPlanId] : null;

  return (
    <div className="grid flex-1 bg-paper lg:grid-cols-[22rem_minmax(0,1fr)] xl:grid-cols-[26rem_minmax(0,1fr)]">
      <aside className="bg-emerald-800 px-5 py-6 text-white sm:px-8 lg:py-12">
        <div className="lg:sticky lg:top-28">
          <h1 className="font-display text-3xl leading-tight lg:text-4xl">Start your breakfast plan</h1>

          <nav aria-label="Onboarding Progress" className="mt-5 lg:mt-10">
            <ol className="flex gap-2 lg:flex-col lg:gap-0">
              {["Plan", "Contact", "Address", "Diet", "Review"].map((label, i) => {
                const step = i + 1;
                const isCurrent = currentStep === step;
                const isDone = currentStep > step;
                return (
                  <li
                    key={label}
                    aria-current={isCurrent ? "step" : undefined}
                    className={cn(
                      "flex-1 border-t-4 pt-2 text-xs lg:flex-none lg:border-l-4 lg:border-t-0 lg:py-2.5 lg:pl-4 lg:text-base",
                      isCurrent ? "border-amber-300 font-semibold text-white" : isDone ? "border-white/70 text-white" : "border-white/25 text-emerald-100"
                    )}
                  >
                    {label}
                    {isDone ? <span className="sr-only"> (done)</span> : null}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-10 hidden border-t border-white/20 pt-6 lg:block" aria-live="polite">
            {chosen ? (
              <>
                <p className="text-emerald-100">{chosen.name} plan</p>
                <p className="mt-1 font-display text-4xl tabular-nums">
                  {inr(chosen.monthlyPriceINR)}
                  <span className="ml-2 font-sans text-base text-emerald-100">a month</span>
                </p>
              </>
            ) : (
              <p className="text-emerald-100">Pick a plan to see your price.</p>
            )}
            <p className="mt-4 text-sm text-emerald-100">No payment today. We confirm on WhatsApp first.</p>
          </div>
        </div>
      </aside>

      <div className="px-5 py-10 sm:px-8 lg:px-16 lg:py-14">
        <div className="mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} noValidate>
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl text-ink">Which plan?</h2>

                {!isSignedIn && (
                  <p className="text-sm text-body">You can compare plans now. We ask for your details after you sign in.</p>
                )}

                <div className="grid gap-4 rounded-2xl focus:outline-none sm:grid-cols-2" data-error-anchor="plan" tabIndex={-1}>
                  {(["standard", "premium"] as PlanTier[]).map((tier) => {
                    const plan = OFFICIAL_PLANS[tier];
                    const selected = selectedPlanId === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedPlanId(tier)}
                        className={cn(
                          "flex flex-col rounded-2xl border-2 bg-white p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2",
                          selected ? "border-emerald-800" : "border-rule hover:border-emerald-800/50"
                        )}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="font-display text-2xl text-ink">{plan.name}</span>
                          <span
                            aria-hidden="true"
                            className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2", selected ? "border-emerald-800 bg-emerald-800 text-white" : "border-rule")}
                          >
                            {selected && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </span>
                        <span className="mt-2 font-display text-3xl tabular-nums text-emerald-800">
                          {inr(plan.monthlyPriceINR)}
                          <span className="ml-1.5 font-sans text-sm text-content-muted">a month</span>
                        </span>
                        <span className="mt-4 text-sm leading-relaxed text-body">
                          {tier === "standard"
                            ? "Fresh breakfast every delivery day, MedCity Smiles and a free monthly health checkup."
                            : "Everything in Standard, plus Healthy Juice Drops by CARE by Berrybeats and MedCity Labs discounts."}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.plan && (
                  <p role="alert" className="text-sm font-semibold text-red-700">
                    {errors.plan}
                  </p>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display text-3xl text-ink">How do we reach you?</h2>
                  <p className="text-sm text-body">We confirm your deliveries on WhatsApp.</p>
                </div>

                <div className="space-y-4 pt-2">
                  <div>
                    <label htmlFor="fullName" className={authLabelClass}>
                      Full Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="fullName"
                        aria-invalid={errors.fullName ? true : undefined}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="e.g. Aditi Rao"
                        className={authInputClass}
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
                        className={authInputClass}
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
                <div className="space-y-2">
                  <h2 className="font-display text-3xl text-ink">Where should we deliver?</h2>
                  <p className="text-sm text-body">We confirm that we cover your pincode after you register.</p>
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
                <div className="space-y-2">
                  <h2 className="font-display text-3xl text-ink">Anything we should know?</h2>
                  <p className="text-sm text-body">Our team confirms what we can accommodate.</p>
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
                <h2 className="font-display text-3xl text-ink">Check and send</h2>

                <dl className="border-t border-rule">
                  {[
                    {
                      label: "Plan",
                      step: 1 as const,
                      value: `${activePlan.name}, ${inr(activePlan.monthlyPriceINR)} a month. Delivery included.`,
                    },
                    {
                      label: "Contact",
                      step: 2 as const,
                      value: [customer.fullName, customer.phone, emailLocked ? accountEmail : customer.email].filter(Boolean).join(", "),
                    },
                    {
                      label: "Delivery",
                      step: 3 as const,
                      value: [deliveryAddress.flatNo, deliveryAddress.buildingName, deliveryAddress.streetAddress, deliveryAddress.area, `${deliveryAddress.city || ""} ${deliveryAddress.pincode}`.trim()].filter(Boolean).join(", "),
                    },
                    {
                      label: "Diet",
                      step: 4 as const,
                      value: `${DIETARY_TYPE_LABELS[dietaryPreferences.dietaryType]}. Allergies: ${dietaryPreferences.allergies.length ? dietaryPreferences.allergies.join(", ") : "none reported"}`,
                    },
                  ].map((row) => (
                    <div key={row.label} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-rule py-4 sm:grid-cols-[7rem_1fr_auto]">
                      <dt className="text-sm text-content-muted">{row.label}</dt>
                      <dd className="col-span-2 row-start-2 text-ink [overflow-wrap:anywhere] sm:col-span-1 sm:col-start-2 sm:row-start-1">{row.value}</dd>
                      <dd className="col-start-2 row-start-1 sm:col-start-3">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(row.step)}
                          className="-my-2 min-h-[44px] rounded px-2 text-sm font-semibold text-emerald-800 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                        >
                          Edit<span className="sr-only"> {row.label.toLowerCase()}</span>
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-sm text-body">
                  No payment today. We confirm your start date on WhatsApp. By submitting you agree to our{" "}
                  <PolicyLink slug="terms" className="font-semibold text-emerald-800 underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">
                    terms
                  </PolicyLink>{" "}
                  and{" "}
                  <PolicyLink slug="refund" className="font-semibold text-emerald-800 underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">
                    refund and pause policy
                  </PolicyLink>
                  . Confirmed payments are non-refundable.
                </p>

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
                  Cancel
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
                  <span>Send registration</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              )}
            </div>
          </form>
        </div>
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
