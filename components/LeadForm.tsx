"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { leadSchema, PROPERTY_TYPES, type ErrorCode } from "@/lib/schema";
import type { Dict, Locale } from "@/lib/i18n";

type Errors = Partial<Record<string, ErrorCode>>;

export default function LeadForm({
  locale,
  dict,
  compact = false,
  idPrefix = "lead",
}: {
  locale: Locale;
  dict: Dict;
  compact?: boolean;
  idPrefix?: string;
}) {
  const f = dict.form;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const successHeading = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (status === "done") successHeading.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      city: String(fd.get("city") ?? ""),
      address: String(fd.get("address") ?? ""),
      propertyType: String(fd.get("propertyType") ?? ""),
      units: String(fd.get("units") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      locale,
    };

    const parsed = leadSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = (issue.message as ErrorCode) in f.errors ? (issue.message as ErrorCode) : "required";
      }
      // An empty required field should say "required", not "invalid format".
      for (const k of ["email", "phone"] as const) if (next[k] && !raw[k].trim()) next[k] = "required";
      setErrors(next);
      setStatus("idle");
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("bad response");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-canal/30 bg-canal-soft p-7 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-canal text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <h3 ref={successHeading} tabIndex={-1} className="text-2xl outline-none">{f.successTitle}</h3>
        <p className="mt-2 text-slate-text">{f.successText}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-5 !py-2.5">
          {f.another}
        </button>
      </div>
    );
  }

  const id = (n: string) => `${idPrefix}-${n}`;
  const err = (n: string) =>
    errors[n] ? (
      <p id={`${id(n)}-err`} className="mt-1.5 text-sm font-medium text-red-700">
        {f.errors[errors[n] as ErrorCode]}
      </p>
    ) : null;
  const aria = (n: string) => ({
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": errors[n] ? `${id(n)}-err` : undefined,
  });
  const label = "mb-1.5 block text-sm font-semibold text-navy-900";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label={f.title}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={compact ? "sm:col-span-2" : ""}>
          <label htmlFor={id("name")} className={label}>{f.name}</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" placeholder={f.namePh} className="field" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>{f.email}</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" placeholder={f.emailPh} className="field" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>{f.phone}</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder={f.phonePh} className="field" {...aria("phone")} />
          {err("phone")}
        </div>
        <div className={compact ? "sm:col-span-2" : ""}>
          <label htmlFor={id("city")} className={label}>{f.city}</label>
          <input id={id("city")} name="city" type="text" autoComplete="address-level2" placeholder={f.cityPh} className="field" {...aria("city")} />
          {err("city")}
        </div>

        {!compact && (
          <>
            <div>
              <label htmlFor={id("address")} className={label}>{f.address}</label>
              <input id={id("address")} name="address" type="text" autoComplete="street-address" placeholder={f.addressPh} className="field" />
            </div>
            <div>
              <label htmlFor={id("propertyType")} className={label}>{f.propertyType}</label>
              <select id={id("propertyType")} name="propertyType" className="field" defaultValue="">
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>{f.propertyTypes[t]}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={id("units")} className={label}>{f.units}</label>
              <input id={id("units")} name="units" type="text" inputMode="numeric" placeholder={f.unitsPh} className="field" {...aria("units")} />
              {err("units")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={id("message")} className={label}>{f.message}</label>
              <textarea id={id("message")} name="message" rows={4} placeholder={f.messagePh} className="field resize-y" />
            </div>
          </>
        )}
      </div>

      {/* Honeypot – hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-slate-text">
          <input id={id("consent")} name="consent" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#0f2a43]" {...aria("consent")} />
          <span>
            {f.consent.split(f.privacyLink)[0]}
            <Link href={`/${locale}/privacy`} className="font-semibold text-navy-900 underline underline-offset-2" target="_blank">
              {f.privacyLink}
            </Link>
            {f.consent.split(f.privacyLink)[1] ?? ""}
          </span>
        </label>
        {err("consent")}
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
        {status === "sending" ? f.sending : f.submit}
        {status !== "sending" && (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        )}
      </button>

      <p role="alert" className="text-sm font-medium text-red-700" hidden={status !== "error"}>
        {status === "error" ? f.serverError : null}
      </p>
      <p className="text-center text-xs text-slate-text">{f.testNote}</p>
    </form>
  );
}
