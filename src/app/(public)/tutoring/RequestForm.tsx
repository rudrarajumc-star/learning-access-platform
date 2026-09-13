"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@/lib/analytics/client";

export default function RequestForm() {
  const params = useSearchParams();
  const className = params.get("class");
  const classDay = params.get("day");
  const classTime = params.get("time");
  const isSeatReservation = Boolean(className);

  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const payload = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}
    track("lead_submit", { type: String(payload.type || "Tutor request") });
    setBusy(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e4f6ef] text-good">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-ink">
          {isSeatReservation ? "You have a seat." : "You're on the list."}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">
          {isSeatReservation
            ? "We'll email the class link before it starts. There's no cost, ever."
            : "We'll match you with a tutor and reach out about times that work. It usually takes a few days. There's no cost, ever."}
        </p>
        <button className="btn-ghost mt-5" onClick={() => setSent(false)}>Sign up someone else</button>
      </div>
    );
  }

  return (
    <form className="card space-y-4 p-6" onSubmit={submit}>
      <input type="hidden" name="type" value={isSeatReservation ? "Class seat reservation" : "Tutor request"} />
      {isSeatReservation && (
        <>
          <input type="hidden" name="class" value={className ?? ""} />
          <input type="hidden" name="classDay" value={classDay ?? ""} />
          <input type="hidden" name="classTime" value={classTime ?? ""} />
        </>
      )}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {isSeatReservation && (
        <div className="rounded-lg border border-brand/25 bg-brand-soft/50 px-3.5 py-2.5 text-sm text-ink">
          Reserving a seat in <span className="font-medium">{className}</span>
          {classDay && classTime ? ` · ${classDay} ${classTime}` : ""}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Student's first name">
          <input required name="name" className="input" placeholder="First name is fine" />
        </Field>
        <Field label="Grade">
          <select name="grade" className="input">
            {["3", "4", "5", "6", "7", "8", "9", "10", "Other"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </Field>
      </div>
      {!isSeatReservation && (
        <Field label="What do they need help with?">
          <select name="subject" className="input">
            <option>Math</option>
            <option>Reading / English</option>
            <option>Both</option>
            <option>Something else</option>
          </select>
        </Field>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Languages spoken at home">
          <input name="languages" className="input" placeholder="e.g. Telugu, Hindi, English" />
        </Field>
        <Field label="Best way to reach you">
          <input required name="contact" className="input" placeholder="Phone or email" />
        </Field>
      </div>
      <Field label="Anything we should know?">
        <textarea name="notes" className="input" rows={3} placeholder="When they're free, what they're struggling with, anything at all." />
      </Field>
      <button type="submit" disabled={busy} className="btn-primary w-full py-2.5">
        {busy ? "Sending…" : isSeatReservation ? "Reserve my seat" : "Request a tutor"}
      </button>
      <p className="text-center text-xs text-ink-faint">
        Free and confidential. A parent or the student can fill this out.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
