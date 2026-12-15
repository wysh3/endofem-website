"use client";

import { FormEvent, useState } from "react";
import { PilotSuccess } from "./pilot-success";

export function PilotForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const normalized = email.trim().toLowerCase();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
    if (!valid) {
      setError("Use a valid email.");
      setSent(false);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized, company: "", source: "join" }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Could not save your email.");
      setSent(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Try again.");
      setSent(false);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return <PilotSuccess className="pilot-page-success" />;
  }

  return (
    <form className="pilot-form" onSubmit={submit} noValidate autoComplete="off" data-form-type="other">
      <div className="pilot-field">
        <label htmlFor="pilot-email">Email address</label>
        <input
          id="pilot-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="off"
          data-bwignore="true"
          data-1p-ignore="true"
          data-lpignore="true"
          placeholder="hello@you.com"
          value={email}
          aria-describedby={error ? "pilot-email-error" : undefined}
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
        />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Saving" : "Join"}
      </button>

      <p aria-live="polite" className="pilot-status">
        {error ? (
          <span className="field-error" id="pilot-email-error">{error}</span>
        ) : null}
      </p>
    </form>
  );
}
