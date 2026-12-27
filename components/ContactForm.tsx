"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Loader2 } from "lucide-react";

import {
  budgetOptions,
  contactServiceOptions,
  timelineOptions,
} from "@/lib/build-sheets";
import {
  contactFieldOrder,
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactFieldName,
  type ContactPayload,
} from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site";
import "../styles/light/contact-form.css";
import "../styles/dark/contact-form.css";

type SubmitStatus = "idle" | "submitting" | "success";

type SubmitResult = {
  id: string;
  mode: string;
};

type ContactFormProps = {
  defaultService?: string;
};

const fieldLabels: Record<ContactFieldName, string> = {
  name: "Name",
  email: "Work email",
  company: "Company",
  currentSite: "Current website",
  service: "What you need",
  budget: "Budget range",
  timeline: "Start date",
  details: "Project details",
};

const initialValues: ContactPayload = {
  name: "",
  email: "",
  company: "",
  currentSite: "",
  service: "",
  budget: "",
  timeline: "",
  details: "",
  website: "",
};

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [values, setValues] = useState<ContactPayload>({ ...initialValues, service: defaultService });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const fieldRefs = useRef<Partial<Record<ContactFieldName, HTMLElement | null>>>({});
  const timelineGroupRef = useRef<HTMLFieldSetElement | null>(null);
  const firstTimelineRef = useRef<HTMLInputElement | null>(null);
  const successRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const focusField = (field: ContactFieldName) => {
    if (field === "timeline") {
      const checked = timelineGroupRef.current?.querySelector<HTMLInputElement>(
        'input[name="timeline"]:checked',
      );
      (checked ?? firstTimelineRef.current)?.focus();
      return;
    }
    fieldRefs.current[field]?.focus();
  };

  const setField = (field: keyof ContactPayload, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);

    if (submitted && field !== "website") {
      const key = field as ContactFieldName;
      const nextErrors = validateContact(next).errors;
      setErrors((previous) => {
        if (!previous[key] && !nextErrors[key]) return previous;
        return { ...previous, [key]: nextErrors[key] };
      });
    }
  };

  const handleBlur = (field: ContactFieldName) => {
    if (!submitted) return;
    const nextErrors = validateContact(values).errors;
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const resetForm = () => {
    setValues({ ...initialValues, service: defaultService });
    setErrors({});
    setSubmitted(false);
    setFormError(null);
    setResult(null);
    setStatus("idle");
    window.setTimeout(() => fieldRefs.current.name?.focus(), 0);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const checked = validateContact(values);
    setSubmitted(true);
    setErrors(checked.errors);
    setFormError(null);

    if (!checked.valid) {
      const firstInvalid = contactFieldOrder.find((field) => checked.errors[field]);
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.data),
      });
      const payload = (await response.json().catch(() => null)) as
        | { ok: true; id: string; mode: string }
        | { ok: false; errors?: ContactErrors; message?: string }
        | null;

      if (!response.ok || !payload || payload.ok !== true) {
        if (payload && payload.ok === false && payload.errors) {
          setErrors(payload.errors);
          const firstInvalid = contactFieldOrder.find((field) => payload.errors?.[field]);
          if (firstInvalid) focusField(firstInvalid);
        }
        setFormError(
          payload && payload.ok === false && payload.message
            ? payload.message
            : "We couldn't send your brief just now. Please try again in a moment.",
        );
        setStatus("idle");
        return;
      }

      setResult({ id: payload.id, mode: payload.mode });
      setStatus("success");
    } catch {
      setFormError("The connection dropped before your brief went through. Please try again.");
      setStatus("idle");
    }
  };

  const errorFields = contactFieldOrder.filter((field) => Boolean(errors[field]));
  const showSummary = submitted && errorFields.length > 0;
  const isSubmitting = status === "submitting";
  const detailsCount = values.details.length;
  const detailsDescribedBy = [
    "details-hint",
    errors.details ? "details-error" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="contact-form" id="brief">
      <div className="contact-form__head">
        <div>
          <p className="eyebrow">Project brief</p>
          <h2 className="contact-form__title">Tell us about the build.</h2>
        </div>
        <span className="contact-form__time">Takes about 2 minutes</span>
      </div>

      {status === "success" && result ? (
        <div className="contact-success" role="status">
          <span className="contact-success__icon" aria-hidden="true">
            <Check size={22} strokeWidth={2.6} />
          </span>
          <p className="eyebrow contact-success__eyebrow">Brief logged</p>
          <h3 ref={successRef} tabIndex={-1} className="contact-success__title">
            Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""}. We&apos;ll take it from here.
          </h3>

          {result.mode === "demo" ? (
            <>
              <p className="contact-success__text">
                Your reference is <strong>{result.id}</strong>. Your brief passed every check and was saved to this
                demo&apos;s local inquiry log.
              </p>
              <div className="contact-success__demo">
                <strong>Demo mode — not delivered to an inbox.</strong>
                <p>
                  This site isn&apos;t connected to an email service yet, so no one has been notified. To reach a
                  person now, email{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Delivery switches on as soon as the{" "}
                  <code>RESEND_API_KEY</code> or <code>CONTACT_WEBHOOK_URL</code> environment variables are set.
                </p>
              </div>
            </>
          ) : result.mode === "saved" ? (
            <>
              <p className="contact-success__text">
                Your reference is <strong>{result.id}</strong>. Your brief passed every check and was saved to our
                inquiry log.
              </p>
              <div className="contact-success__demo">
                <strong>Saved — but not delivered to the inbox yet.</strong>
                <p>
                  The email service didn&apos;t confirm delivery, so please email{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> directly to make sure we see it. Your
                  reference is <strong>{result.id}</strong>.
                </p>
              </div>
            </>
          ) : (
            <p className="contact-success__text">
              Your reference is <strong>{result.id}</strong>. Your brief is in our inbox, and Maya or Priya will
              reply within one business day — usually sooner.
            </p>
          )}

          <div className="contact-success__actions">
            <Link href="/work" className="btn btn-dark">
              See selected work
              <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
            </Link>
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Send another brief
            </button>
          </div>
        </div>
      ) : (
        <form className="contact-form__form" onSubmit={onSubmit} noValidate>
          <p className="contact-form__legend">
            Fields marked <span aria-hidden="true">*</span>
            <span className="sr-only">with an asterisk</span> are required.
          </p>

          {showSummary ? (
            <div className="contact-form__summary" role="alert">
              <p>
                <strong>
                  Check {errorFields.length} {errorFields.length === 1 ? "field" : "fields"} before sending.
                </strong>
              </p>
              <ul>
                {errorFields.map((field) => (
                  <li key={field}>
                    <button type="button" onClick={() => focusField(field)}>
                      {fieldLabels[field]}: {errors[field]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {formError ? (
            <div className="contact-form__alert" role="alert">
              <AlertCircle size={18} aria-hidden="true" strokeWidth={2} />
              <p>
                {formError} You can also email{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </p>
            </div>
          ) : null}

          <div className="contact-form__grid">
            <div className={`field${errors.name ? " has-error" : ""}`}>
              <label htmlFor="name">
                Name <span className="field__req" aria-hidden="true">*</span>
              </label>
              <input
                ref={(node) => {
                  fieldRefs.current.name = node;
                }}
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={contactLimits.name.max}
                placeholder="Alex Rivera"
                value={values.name}
                onChange={(event) => setField("name", event.target.value)}
                onBlur={() => handleBlur("name")}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name ? (
                <p className="field__error" id="name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.email ? " has-error" : ""}`}>
              <label htmlFor="email">
                Work email <span className="field__req" aria-hidden="true">*</span>
              </label>
              <input
                ref={(node) => {
                  fieldRefs.current.email = node;
                }}
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                maxLength={contactLimits.email.max}
                placeholder="alex@company.com"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                onBlur={() => handleBlur("email")}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email ? (
                <p className="field__error" id="email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.company ? " has-error" : ""}`}>
              <label htmlFor="company">Company</label>
              <input
                ref={(node) => {
                  fieldRefs.current.company = node;
                }}
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                maxLength={contactLimits.company.max}
                placeholder="Company or project name"
                value={values.company}
                onChange={(event) => setField("company", event.target.value)}
                onBlur={() => handleBlur("company")}
                aria-invalid={errors.company ? true : undefined}
                aria-describedby={errors.company ? "company-error" : undefined}
              />
              {errors.company ? (
                <p className="field__error" id="company-error">
                  {errors.company}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.currentSite ? " has-error" : ""}`}>
              <label htmlFor="currentSite">Current website</label>
              <input
                ref={(node) => {
                  fieldRefs.current.currentSite = node;
                }}
                id="currentSite"
                name="currentSite"
                type="text"
                inputMode="url"
                autoComplete="url"
                maxLength={contactLimits.currentSite.max}
                placeholder="yourcompany.com (optional)"
                value={values.currentSite}
                onChange={(event) => setField("currentSite", event.target.value)}
                onBlur={() => handleBlur("currentSite")}
                aria-invalid={errors.currentSite ? true : undefined}
                aria-describedby={errors.currentSite ? "currentSite-error" : undefined}
              />
              {errors.currentSite ? (
                <p className="field__error" id="currentSite-error">
                  {errors.currentSite}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.service ? " has-error" : ""}`}>
              <label htmlFor="service">
                What do you need? <span className="field__req" aria-hidden="true">*</span>
              </label>
              <div className="select-wrap">
                <select
                  ref={(node) => {
                    fieldRefs.current.service = node;
                  }}
                  id="service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(event) => setField("service", event.target.value)}
                  onBlur={() => handleBlur("service")}
                  aria-invalid={errors.service ? true : undefined}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {contactServiceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" strokeWidth={1.8} />
              </div>
              {errors.service ? (
                <p className="field__error" id="service-error">
                  {errors.service}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.budget ? " has-error" : ""}`}>
              <label htmlFor="budget">
                Budget range <span className="field__req" aria-hidden="true">*</span>
              </label>
              <div className="select-wrap">
                <select
                  ref={(node) => {
                    fieldRefs.current.budget = node;
                  }}
                  id="budget"
                  name="budget"
                  required
                  value={values.budget}
                  onChange={(event) => setField("budget", event.target.value)}
                  onBlur={() => handleBlur("budget")}
                  aria-invalid={errors.budget ? true : undefined}
                  aria-describedby={errors.budget ? "budget-error budget-hint" : "budget-hint"}
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgetOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" strokeWidth={1.8} />
              </div>
              <p className="field__hint" id="budget-hint">
                A rough range is fine — it helps us right-size the scope.
              </p>
              {errors.budget ? (
                <p className="field__error" id="budget-error">
                  {errors.budget}
                </p>
              ) : null}
            </div>

            <fieldset
              ref={timelineGroupRef}
              className={`field field--full${errors.timeline ? " has-error" : ""}`}
              aria-describedby={errors.timeline ? "timeline-error" : undefined}
            >
              <legend>
                When do you want to start? <span className="field__req" aria-hidden="true">*</span>
              </legend>
              <div className="choices">
                {timelineOptions.map((option, index) => (
                  <label key={option.value} className="choice">
                    <input
                      ref={(node) => {
                        if (index === 0) firstTimelineRef.current = node;
                      }}
                      type="radio"
                      name="timeline"
                      value={option.value}
                      checked={values.timeline === option.value}
                      onChange={() => setField("timeline", option.value)}
                      onBlur={() => handleBlur("timeline")}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.timeline ? (
                <p className="field__error" id="timeline-error">
                  {errors.timeline}
                </p>
              ) : null}
            </fieldset>

            <div className={`field field--full${errors.details ? " has-error" : ""}`}>
              <div className="field__label-row">
                <label htmlFor="details">
                  Project details <span className="field__req" aria-hidden="true">*</span>
                </label>
                <span className="field__count" aria-hidden="true">
                  {detailsCount.toLocaleString("en-US")} / {contactLimits.details.max.toLocaleString("en-US")}
                </span>
              </div>
              <textarea
                ref={(node) => {
                  fieldRefs.current.details = node;
                }}
                id="details"
                name="details"
                rows={6}
                required
                maxLength={contactLimits.details.max}
                placeholder="What are you building, who is it for, and what needs to change? Share any deadlines, existing tools, or links we should look at."
                value={values.details}
                onChange={(event) => setField("details", event.target.value)}
                onBlur={() => handleBlur("details")}
                aria-invalid={errors.details ? true : undefined}
                aria-describedby={detailsDescribedBy}
              />
              <p className="field__hint" id="details-hint">
                At least {contactLimits.details.min} characters. A short paragraph is plenty.
              </p>
              {errors.details ? (
                <p className="field__error" id="details-error">
                  {errors.details}
                </p>
              ) : null}
            </div>
          </div>

          {/* Honeypot — hidden from people, tempting to bots. */}
          <div className="contact-form__hp" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(event) => setField("website", event.target.value)}
            />
          </div>

          <div className="contact-form__foot">
            <button type="submit" className="btn btn-primary btn-lg contact-form__submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="spin" size={18} aria-hidden="true" strokeWidth={2.2} />
                  Sending…
                </>
              ) : (
                <>
                  Send project brief
                  <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
                </>
              )}
            </button>
            <p className="contact-form__privacy">
              We only use these details to reply about your project — no newsletter, no lists, no resale. Read our{" "}
              <Link href="/privacy">privacy note</Link>.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
