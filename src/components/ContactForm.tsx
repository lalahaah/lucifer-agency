"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_FORM, SITE } from "@/lib/constants";
import {
  BUDGET_OPTIONS,
  LIMITS,
  SERVICE_OPTIONS,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

// Styles for the black CTA section. The global `a/button:focus` outline is black,
// so focus rings are overridden to white here.
const label = "block text-xs font-medium uppercase tracking-widest text-white/50 mb-2";
const control =
  "w-full bg-transparent border-0 border-b border-white/30 py-3 text-base text-white " +
  "placeholder:text-white/30 rounded-none focus:border-white focus:outline-none";
const errorText = "mt-2 text-xs text-white";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      company: form.get("company"),
      email: form.get("email"),
      phone: form.get("phone"),
      service: form.get("service"),
      budget: form.get("budget"),
      message: form.get("message"),
      consent: form.get("consent") === "on",
      website: form.get("website"), // honeypot
    };

    const checked = validateContact(payload);
    if (!checked.ok) {
      setErrors(checked.errors);
      setStatus("idle");
      // Move focus to the first invalid field so keyboard/screen-reader users land on it.
      const first = (Object.keys(checked.errors) as ContactField[])[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      const data = await res.json().catch(() => null);
      if (res.status === 400 && data?.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-white/30 p-10 text-center">
        <p className="text-2xl font-semibold mb-3">{CONTACT_FORM.successTitle}</p>
        <p className="text-white/60">{CONTACT_FORM.successBody}</p>
      </div>
    );
  }

  const invalid = (f: ContactField) => (errors[f] ? true : undefined);
  const describedBy = (f: ContactField) => (errors[f] ? `cf-${f}-err` : undefined);
  const fieldError = (f: ContactField) =>
    errors[f] ? (
      <p id={`cf-${f}-err`} className={errorText}>
        — {errors[f]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="text-left" aria-label="프로젝트 문의">
      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            이름 *
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            required
            aria-invalid={invalid("name")}
            aria-describedby={describedBy("name")}
            className={control}
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor="cf-company" className={label}>
            회사 / 브랜드
          </label>
          <input
            id="cf-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            aria-invalid={invalid("company")}
            aria-describedby={describedBy("company")}
            className={control}
          />
          {fieldError("company")}
        </div>

        <div>
          <label htmlFor="cf-email" className={label}>
            이메일 *
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            required
            aria-invalid={invalid("email")}
            aria-describedby={describedBy("email")}
            className={control}
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor="cf-phone" className={label}>
            연락처
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="010-0000-0000"
            aria-invalid={invalid("phone")}
            aria-describedby={describedBy("phone")}
            className={control}
          />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor="cf-service" className={label}>
            문의 분야
          </label>
          <select
            id="cf-service"
            name="service"
            defaultValue={SERVICE_OPTIONS[0]}
            aria-invalid={invalid("service")}
            aria-describedby={describedBy("service")}
            className={`${control} [&>option]:text-black`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>

        <div>
          <label htmlFor="cf-budget" className={label}>
            예산 범위
          </label>
          <select
            id="cf-budget"
            name="budget"
            defaultValue={BUDGET_OPTIONS[0]}
            aria-invalid={invalid("budget")}
            aria-describedby={describedBy("budget")}
            className={`${control} [&>option]:text-black`}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldError("budget")}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="cf-message" className={label}>
            문의 내용 *
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            maxLength={LIMITS.message}
            required
            placeholder="프로젝트 목적, 일정, 참고 자료 등을 자유롭게 적어 주세요."
            aria-invalid={invalid("message")}
            aria-describedby={describedBy("message")}
            className={`${control} resize-y`}
          />
          {fieldError("message")}
        </div>
      </div>

      <div className="mt-8">
        <label className="flex items-start gap-3 text-sm text-white/60 cursor-pointer">
          <input
            name="consent"
            type="checkbox"
            aria-invalid={invalid("consent")}
            aria-describedby={describedBy("consent")}
            className="mt-1 h-4 w-4 accent-white focus:outline-white focus:outline-offset-2"
          />
          <span>{CONTACT_FORM.consentText}</span>
        </label>
        {fieldError("consent")}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-white text-black px-12 py-4 text-sm font-semibold uppercase hover:opacity-80 transition disabled:opacity-50 focus:outline-white focus:outline-offset-2"
        >
          {status === "sending" ? "Sending…" : "Send Inquiry"}
        </button>

        {status === "error" && (
          <p role="alert" className="text-sm text-white">
            전송에 실패했습니다. 잠시 후 다시 시도하시거나{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 focus:outline-white">
              {SITE.email}
            </a>
            로 직접 보내 주세요.
          </p>
        )}
      </div>
    </form>
  );
}
