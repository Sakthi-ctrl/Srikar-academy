"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Primitives";
import type { Course, EnquiryType } from "@/lib/types";

interface EnquiryFormProps {
  type?: EnquiryType;
  courses: Pick<Course, "slug" | "title">[];
  defaultCourseSlug?: string;
  defaultCourseTitle?: string;
  showOrganizationField?: boolean;
  organizationLabel?: string;
  submitLabel?: string;
  sourcePage?: string;
}

export function EnquiryForm({
  type = "COURSE_ENQUIRY",
  courses,
  defaultCourseSlug = "",
  defaultCourseTitle = "",
  showOrganizationField = false,
  organizationLabel = "Company / Institution Name",
  submitLabel = "Submit Enquiry",
  sourcePage = "/",
}: EnquiryFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedData, setSubmittedData] = React.useState<{
    id: string;
    fullName: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      type,
      fullName: "",
      mobileNumber: "",
      email: "",
      courseSlug: defaultCourseSlug,
      courseTitle: defaultCourseTitle,
      trainingMode:
        type === "CORPORATE_TRAINING"
          ? "Corporate / On-Site"
          : type === "COLLEGE_PARTNERSHIP"
          ? "Institutional Workshop"
          : "Classroom (Coimbatore)",
      organization: "",
      message: "",
      consent: true,
      sourcePage,
      website: "",
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to submit your enquiry. Please try again.");
        return;
      }
      setSubmittedData({ id: json.id, fullName: values.fullName });

      // Fire Google Analytics 4 conversion event if configured
      if (typeof window !== "undefined") {
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.("event", "generate_lead", {
          enquiry_type: values.type,
          course_title: values.courseTitle || "General",
        });
      }

      reset();
    } catch {
      setServerError("Network error while submitting. Please call +91 98430 93936.");
    }
  };

  if (submittedData) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 md:p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#111111]">
          Thank You, {submittedData.fullName}!
        </h3>
        <p className="mt-2 text-sm text-[#292929] max-w-md mx-auto leading-relaxed">
          Your enquiry reference <span className="font-semibold">{submittedData.id}</span> has been received by our Srikara Academy admissions team. We will contact you shortly with programme details and scheduling.
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => setSubmittedData(null)}
        >
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Leave this empty</label>
        <input id="website-hp" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#B90012]/30 bg-[#B90012]/5 p-3.5 text-sm text-[#B90012]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
          >
            Full Name *
          </label>
          <Input
            id="fullName"
            placeholder="Enter your full name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#B90012]">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobileNumber"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
          >
            Mobile Number *
          </label>
          <Input
            id="mobileNumber"
            type="tel"
            placeholder="+91 98430 93936"
            {...register("mobileNumber")}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-[#B90012]">
              {errors.mobileNumber.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
          >
            Email Address *
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#B90012]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="trainingMode"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
          >
            Preferred Training Mode
          </label>
          <Select id="trainingMode" {...register("trainingMode")}>
            <option value="Classroom (Coimbatore)">Classroom (Coimbatore)</option>
            <option value="Live Online">Live Online</option>
            <option value="Hybrid">Hybrid</option>
            {type === "CORPORATE_TRAINING" && (
              <option value="Corporate / On-Site">Corporate / On-Site</option>
            )}
            {type === "COLLEGE_PARTNERSHIP" && (
              <option value="Institutional Workshop">
                Institutional Workshop
              </option>
            )}
          </Select>
        </div>
      </div>

      {showOrganizationField && (
        <div>
          <label
            htmlFor="organization"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
          >
            {organizationLabel}
          </label>
          <Input
            id="organization"
            placeholder={`Enter ${organizationLabel.toLowerCase()}`}
            {...register("organization")}
          />
        </div>
      )}

      <div>
        <label
          htmlFor="courseSlug"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
        >
          Interested Course / Programme
        </label>
        <Select
          id="courseSlug"
          {...register("courseSlug", {
            onChange: (e) => {
              const selected = courses.find((c) => c.slug === e.target.value);
              setValue("courseTitle", selected ? selected.title : e.target.value);
            },
          })}
        >
          <option value="">Select a programme or general counselling</option>
          {courses.map((course) => (
            <option key={course.slug} value={course.slug}>
              {course.title}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#292929]"
        >
          Message / Questions (Optional)
        </label>
        <Textarea
          id="message"
          placeholder="Tell us about your background, preferred timing, or training requirements..."
          {...register("message")}
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="consent"
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-[#E5E5E5] accent-[#B90012]"
          {...register("consent")}
        />
        <label htmlFor="consent" className="text-xs text-[#666666] leading-relaxed">
          I agree to be contacted by Srikara Academy via phone, WhatsApp, or email regarding courses, demo sessions, and admissions in accordance with the Privacy Policy.
        </label>
      </div>
      {errors.consent && (
        <p className="text-xs text-[#B90012]">{errors.consent.message}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{submitLabel}</span>
          </>
        )}
      </Button>
    </form>
  );
}
