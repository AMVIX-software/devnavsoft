"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import {
  contactEnquirySchema,
  ENQUIRY_TYPE_OPTIONS,
  ESTIMATED_BUDGET_OPTIONS,
  EXPECTED_TIMELINE_OPTIONS,
  type ContactEnquiryInput,
  type EnquiryTypeValue,
} from "@/lib/validation";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  isSubmissionReady: boolean;
  defaultEnquiryType?: string;
  defaultService?: string;
}

const inputBaseClass =
  "mt-1.5 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent-cobalt)] focus:outline-none disabled:cursor-not-allowed disabled:bg-[var(--color-bg-subtle)] disabled:opacity-70";

function isValidEnquiryType(value: string | undefined): value is EnquiryTypeValue {
  return ENQUIRY_TYPE_OPTIONS.some((item) => item.value === value);
}

export function ContactForm({
  isSubmissionReady,
  defaultEnquiryType,
  defaultService,
}: ContactFormProps) {
  const [submitState, setSubmitState] = React.useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const loadedAtRef = React.useRef<number>(0);

  React.useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const initialType: EnquiryTypeValue = isValidEnquiryType(defaultEnquiryType)
    ? defaultEnquiryType
    : "web-development";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      enquiryType: initialType,
      interestedService: defaultService || "",
      estimatedBudget: "",
      expectedTimeline: "",
      projectDescription: "",
      privacyConsent: false,
      website: "",
    },
  });

  const submitEnquiry = async (values: ContactEnquiryInput) => {
    if (!isSubmissionReady) return;

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          formLoadedAt: loadedAtRef.current || undefined,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitState({
          status: "error",
          message:
            payload.message ||
            "Unable to submit your enquiry right now. Please try again shortly.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          payload.message ||
          "Thank you for reaching out. Your enquiry has been delivered.",
      });
      reset({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        enquiryType: initialType,
        interestedService: defaultService || "",
        estimatedBudget: "",
        expectedTimeline: "",
        projectDescription: "",
        privacyConsent: false,
        website: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please check your connection and try again.",
      });
    }
  };

  return (
    <div className="rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-10">
      {!isSubmissionReady ? (
        <div
          role="status"
          className="mb-8 flex items-start gap-3.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-5"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-amber)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Online enquiry delivery is currently paused
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              This form requires an active server-side email provider configuration before
              submissions can be delivered. Submission is intentionally disabled until
              configured.
            </p>
          </div>
        </div>
      ) : null}

      {submitState.status === "success" ? (
        <div
          role="status"
          className="mb-8 flex items-start gap-3.5 rounded-2xl border border-[var(--color-success)]/30 bg-[var(--color-success-soft)] p-5"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Enquiry sent
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {submitState.message}
            </p>
          </div>
        </div>
      ) : null}

      {submitState.status === "error" ? (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3.5 rounded-2xl border border-[var(--color-danger)]/30 bg-[var(--color-danger-soft)] p-5"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-danger)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Submission could not be completed
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {submitState.message}
            </p>
          </div>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          void handleSubmit(submitEnquiry)(event);
        }}
        noValidate
        className="space-y-6"
      >
        {/* Honeypot anti-spam input */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Full name <span className="text-[var(--color-danger)]">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={cn(
                inputBaseClass,
                errors.fullName && "border-[var(--color-danger)]"
              )}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p
                id="fullName-error"
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-danger)]"
              >
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Email address <span className="text-[var(--color-danger)]">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn(
                inputBaseClass,
                errors.email && "border-[var(--color-danger)]"
              )}
              {...register("email")}
            />
            {errors.email ? (
              <p
                id="email-error"
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-danger)]"
              >
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Phone number{" "}
              <span className="text-xs font-normal text-[var(--color-text-muted)]">
                (optional)
              </span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 014 8920"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputBaseClass}
              {...register("phone")}
            />
            {errors.phone ? (
              <p
                id="phone-error"
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-danger)]"
              >
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Company or organization{" "}
              <span className="text-xs font-normal text-[var(--color-text-muted)]">
                (optional)
              </span>
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Organization name"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "company-error" : undefined}
              className={inputBaseClass}
              {...register("company")}
            />
            {errors.company ? (
              <p
                id="company-error"
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-danger)]"
              >
                {errors.company.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiryType"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Enquiry type <span className="text-[var(--color-danger)]">*</span>
            </label>
            <select
              id="enquiryType"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
              className={inputBaseClass}
              {...register("enquiryType")}
            >
              {ENQUIRY_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.enquiryType ? (
              <p
                id="enquiryType-error"
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-danger)]"
              >
                {errors.enquiryType.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="interestedService"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Interested service{" "}
              <span className="text-xs font-normal text-[var(--color-text-muted)]">
                (optional)
              </span>
            </label>
            <select
              id="interestedService"
              disabled={!isSubmissionReady}
              className={inputBaseClass}
              {...register("interestedService")}
            >
              <option value="">Select a service (optional)</option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="estimatedBudget"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Estimated budget{" "}
              <span className="text-xs font-normal text-[var(--color-text-muted)]">
                (optional)
              </span>
            </label>
            <select
              id="estimatedBudget"
              disabled={!isSubmissionReady}
              className={inputBaseClass}
              {...register("estimatedBudget")}
            >
              <option value="">Select budget range (optional)</option>
              {ESTIMATED_BUDGET_OPTIONS.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="expectedTimeline"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              Expected timeline{" "}
              <span className="text-xs font-normal text-[var(--color-text-muted)]">
                (optional)
              </span>
            </label>
            <select
              id="expectedTimeline"
              disabled={!isSubmissionReady}
              className={inputBaseClass}
              {...register("expectedTimeline")}
            >
              <option value="">Select timeline (optional)</option>
              {EXPECTED_TIMELINE_OPTIONS.map((timeline) => (
                <option key={timeline} value={timeline}>
                  {timeline}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="projectDescription"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            Project description <span className="text-[var(--color-danger)]">*</span>
          </label>
          <textarea
            id="projectDescription"
            rows={5}
            placeholder="Describe what you are looking to build, key goals, or questions..."
            disabled={!isSubmissionReady}
            aria-invalid={Boolean(errors.projectDescription)}
            aria-describedby={
              errors.projectDescription ? "projectDescription-error" : undefined
            }
            className={cn(
              inputBaseClass,
              errors.projectDescription && "border-[var(--color-danger)]"
            )}
            {...register("projectDescription")}
          />
          {errors.projectDescription ? (
            <p
              id="projectDescription-error"
              role="alert"
              className="mt-1.5 text-xs text-[var(--color-danger)]"
            >
              {errors.projectDescription.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              disabled={!isSubmissionReady}
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={
                errors.privacyConsent ? "privacyConsent-error" : undefined
              }
              className="mt-1 h-4 w-4 rounded border-[var(--color-border-strong)] accent-[var(--color-accent-primary)]"
              {...register("privacyConsent")}
            />
            <span className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              I agree to the{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-[var(--color-text-primary)] underline underline-offset-4"
              >
                Privacy Policy
              </Link>{" "}
              and consent to my submitted information being used solely to respond to this
              enquiry. <span className="text-[var(--color-danger)]">*</span>
            </span>
          </label>
          {errors.privacyConsent ? (
            <p
              id="privacyConsent-error"
              role="alert"
              className="mt-1.5 text-xs text-[var(--color-danger)]"
            >
              {errors.privacyConsent.message}
            </p>
          ) : null}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!isSubmissionReady || submitState.status === "submitting"}
          >
            {submitState.status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending Enquiry...
              </>
            ) : isSubmissionReady ? (
              "Submit Project Enquiry"
            ) : (
              "Submissions Paused Until Configured"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
