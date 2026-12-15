"use client";

import { FormEvent, PointerEvent, useRef, useState } from "react";
import { PilotSuccess } from "./pilot-success";

type CaptureState = "idle" | "submitting" | "success" | "error";

export function PilotCapture() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<CaptureState>("idle");
  const [message, setMessage] = useState("");

  function reveal() {
    setOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 220);
  }

  function approach(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") reveal();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;

    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setState("error");
      setMessage("Use a valid email.");
      return;
    }

    setState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized, company: "", source: "homepage" }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Could not save your email.");

      setState("success");
      setMessage("");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Could not save your email.");
    }
  }

  return (
    <div className="pilot-capture-proximity" onPointerEnter={approach}>
      <div className={`pilot-capture${open ? " is-open" : ""}${state === "success" ? " is-success" : ""}`}>
        {state === "success" ? (
          <PilotSuccess className="pilot-capture-success" />
        ) : (
          <>
            <button
              className="pilot-capture-trigger primary-button"
              type="button"
              aria-expanded={open}
              onClick={reveal}
            >
              Get Pilot Dossier
            </button>

            <form className="pilot-capture-form" onSubmit={submit} aria-hidden={!open} autoComplete="off" data-form-type="other">
              <label className="sr-only" htmlFor="home-pilot-email">Email address</label>
              <input
                ref={inputRef}
                id="home-pilot-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="off"
                data-bwignore="true"
                data-1p-ignore="true"
                data-lpignore="true"
                placeholder="hello@you.com"
                value={email}
                disabled={!open || state === "submitting"}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (state === "error") setState("idle");
                }}
              />
              <input className="pilot-honeypot" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" disabled={!open} />
              <button className="pilot-capture-submit" type="submit" disabled={!open || state === "submitting"}>
                {state === "submitting" ? "Saving" : "Join"}
              </button>
            </form>

            <span className={`pilot-capture-status${state === "error" ? " is-error" : ""}`} aria-live="polite">
              {message}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
