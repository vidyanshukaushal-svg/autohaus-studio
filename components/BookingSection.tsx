"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { STUDIO_CONFIG, buildStudioWhatsAppUrl } from "@/lib/studioConfig";

interface FormValues {
  fullName: string;
  phone: string;
  vehicle: string;
  vehicleYear: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  phone: "",
  vehicle: "",
  vehicleYear: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  notes: "",
};

function getTodayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidPhoneNumber(value: string): boolean {
  const cleaned = value.replace(/[\s\-().]/g, "");
  return /^\+?\d{7,15}$/.test(cleaned);
}

function buildWhatsAppUrl(values: Partial<FormValues>): string {
  const lines = [
    `Hello ${STUDIO_CONFIG.brandName}, I would like to book an appointment / enquire about a service.`,
  ];

  if (values.fullName?.trim()) {
    lines.push(`Name: ${values.fullName.trim()}`);
  }
  if (values.phone?.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }
  if (values.vehicle?.trim()) {
    const yearSuffix = values.vehicleYear?.trim()
      ? ` (${values.vehicleYear.trim()})`
      : "";
    lines.push(`Vehicle: ${values.vehicle.trim()}${yearSuffix}`);
  }
  if (values.service?.trim()) {
    lines.push(`Service: ${values.service.trim()}`);
  }
  if (values.preferredDate?.trim()) {
    lines.push(`Preferred Date: ${values.preferredDate.trim()}`);
  }
  if (values.preferredTime?.trim()) {
    lines.push(`Preferred Time: ${values.preferredTime.trim()}`);
  }
  if (values.notes?.trim()) {
    lines.push(`Additional Requirements: ${values.notes.trim()}`);
  }

  return buildStudioWhatsAppUrl(lines.join("\n"));
}

export function BookingSection() {
  const { booking } = STUDIO_CONFIG;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    values: FormValues;
    whatsappUrl: string;
  } | null>(null);
  const [minDate, setMinDate] = useState<string>("");

  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const vehicleRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinDate(getTodayLocalDate());

    function handleSelectService(event: Event) {
      const customEvent = event as CustomEvent<string>;
      const chosenService = customEvent.detail;
      if (
        typeof chosenService === "string" &&
        (booking.serviceOptions as readonly string[]).includes(chosenService)
      ) {
        setSubmittedEnquiry(null);
        setValues((prev) => ({ ...prev, service: chosenService }));
        setErrors((prev) => {
          if (!prev.service) return prev;
          const next = { ...prev };
          delete next.service;
          return next;
        });
      }
    }

    window.addEventListener("autohaus:select-service", handleSelectService);
    return () => {
      window.removeEventListener(
        "autohaus:select-service",
        handleSelectService
      );
    };
  }, [booking.serviceOptions]);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(formValues: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!formValues.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (!isValidPhoneNumber(formValues.phone)) {
      nextErrors.phone =
        "Please enter a valid phone number (7 to 15 digits, optional + country code).";
    }

    if (!formValues.vehicle.trim()) {
      nextErrors.vehicle = "Please enter your vehicle make and model.";
    }

    if (!formValues.service.trim()) {
      nextErrors.service = "Please select the service you require.";
    }

    if (!formValues.preferredDate.trim()) {
      nextErrors.preferredDate = "Please choose a preferred appointment date.";
    } else if (formValues.preferredDate < getTodayLocalDate()) {
      nextErrors.preferredDate =
        "Please select today or a future appointment date.";
    }

    if (!formValues.preferredTime.trim()) {
      nextErrors.preferredTime = "Please select a preferred appointment time.";
    }

    return nextErrors;
  }

  function focusFirstError(validationErrors: FormErrors) {
    if (validationErrors.fullName) {
      fullNameRef.current?.focus();
    } else if (validationErrors.phone) {
      phoneRef.current?.focus();
    } else if (validationErrors.vehicle) {
      vehicleRef.current?.focus();
    } else if (validationErrors.service) {
      serviceRef.current?.focus();
    } else if (validationErrors.preferredDate) {
      dateRef.current?.focus();
    } else if (validationErrors.preferredTime) {
      timeRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(values);
    setSubmittedEnquiry({ values, whatsappUrl });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleDirectWhatsApp() {
    const whatsappUrl = buildWhatsAppUrl(values);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedEnquiry(null);
  }

  const inputBaseClass =
    "mt-2 min-h-[46px] w-full rounded-xl border bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73]/70 transition-colors duration-200 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#1D1D1F]";

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            {booking.eyebrow}
          </p>
          <h2
            id="booking-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl lg:text-[54px]"
          >
            {booking.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {booking.subheadline}
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-black/[0.06] bg-white p-7 sm:mt-14 sm:rounded-3xl sm:p-11">
          {submittedEnquiry ? (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col items-start gap-6 py-4"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1D1D1F] text-[#F5F5F7]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 10.5l3.5 3.5 7.5-8"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Your enquiry is ready.
                </h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-[#6E6E73]">
                  We&apos;ve prepared your booking details for WhatsApp so you
                  can send them directly to our studio concierge. If WhatsApp
                  didn&apos;t open automatically, use the button below.
                </p>
              </div>

              <dl className="grid w-full grid-cols-1 gap-4 rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/70 p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Name
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.fullName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Phone
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Vehicle
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.vehicle}
                    {submittedEnquiry.values.vehicleYear.trim()
                      ? ` (${submittedEnquiry.values.vehicleYear.trim()})`
                      : ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Service
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.service}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Preferred Date
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.preferredDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                    Preferred Time
                  </dt>
                  <dd className="mt-1 font-medium text-[#1D1D1F]">
                    {submittedEnquiry.values.preferredTime}
                  </dd>
                </div>
                {submittedEnquiry.values.notes.trim() && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#6E6E73]">
                      Additional Requirements
                    </dt>
                    <dd className="mt-1 font-medium text-[#1D1D1F]">
                      {submittedEnquiry.values.notes}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={submittedEnquiry.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#1D1D1F] px-7 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:bg-[#333336]"
                >
                  Open in WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#1D1D1F]/25 px-7 text-sm font-medium text-[#1D1D1F] transition-colors duration-200 hover:border-[#1D1D1F] hover:bg-black/[0.03]"
                >
                  Prepare Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={fullNameRef}
                    id="booking-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "booking-full-name-error" : undefined
                    }
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Alex Mercer"
                    className={`${inputBaseClass} ${
                      errors.fullName
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="booking-full-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Phone number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "booking-phone-error" : undefined
                    }
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+1 415 555 0198"
                    className={`${inputBaseClass} ${
                      errors.phone
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="booking-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Vehicle Make & Model */}
                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Vehicle make and model <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={vehicleRef}
                    id="booking-vehicle"
                    name="vehicle"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.vehicle)}
                    aria-describedby={
                      errors.vehicle ? "booking-vehicle-error" : undefined
                    }
                    value={values.vehicle}
                    onChange={(e) => handleChange("vehicle", e.target.value)}
                    placeholder="Porsche 911 Carrera S"
                    className={`${inputBaseClass} ${
                      errors.vehicle
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  />
                  {errors.vehicle && (
                    <p
                      id="booking-vehicle-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.vehicle}
                    </p>
                  )}
                </div>

                {/* Vehicle Year */}
                <div>
                  <label
                    htmlFor="booking-vehicle-year"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Model year{" "}
                    <span className="font-normal text-[#6E6E73]">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="booking-vehicle-year"
                    name="vehicleYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={values.vehicleYear}
                    onChange={(e) =>
                      handleChange("vehicleYear", e.target.value)
                    }
                    placeholder="2025"
                    className={`${inputBaseClass} border-black/[0.12] hover:border-black/[0.25]`}
                  />
                </div>

                {/* Service Required */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Service required <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={serviceRef}
                    id="booking-service"
                    name="service"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "booking-service-error" : undefined
                    }
                    value={values.service}
                    onChange={(e) => handleChange("service", e.target.value)}
                    className={`${inputBaseClass} ${
                      errors.service
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  >
                    <option value="">Select a service or Custom Quote</option>
                    {booking.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="booking-service-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Preferred Appointment Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Preferred appointment date <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={dateRef}
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    min={minDate || undefined}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={
                      errors.preferredDate ? "booking-date-error" : undefined
                    }
                    value={values.preferredDate}
                    onChange={(e) =>
                      handleChange("preferredDate", e.target.value)
                    }
                    className={`${inputBaseClass} ${
                      errors.preferredDate
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  />
                  {errors.preferredDate && (
                    <p
                      id="booking-date-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                {/* Preferred Appointment Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Preferred appointment time <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={timeRef}
                    id="booking-time"
                    name="preferredTime"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.preferredTime)}
                    aria-describedby={
                      errors.preferredTime ? "booking-time-error" : undefined
                    }
                    value={values.preferredTime}
                    onChange={(e) =>
                      handleChange("preferredTime", e.target.value)
                    }
                    className={`${inputBaseClass} ${
                      errors.preferredTime
                        ? "border-red-600"
                        : "border-black/[0.12] hover:border-black/[0.25]"
                    }`}
                  >
                    <option value="">Select a time slot</option>
                    {booking.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p
                      id="booking-time-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.preferredTime}
                    </p>
                  )}
                </div>

                {/* Additional Requirements */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Additional requirements{" "}
                    <span className="font-normal text-[#6E6E73]">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={4}
                    value={values.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    placeholder="Share paint condition, matte/gloss finish preference, wheel or aero goals, or custom quote details."
                    className={`${inputBaseClass} resize-y border-black/[0.12] hover:border-black/[0.25]`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#1D1D1F] px-7 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:bg-[#333336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
                >
                  Prepare Booking &amp; Open WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#1D1D1F]/25 px-7 text-sm font-medium text-[#1D1D1F] transition-colors duration-200 hover:border-[#1D1D1F] hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
                >
                  Quick WhatsApp Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
