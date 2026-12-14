"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { sendMessage } from "@/app/actions";
import { mailto, site, whatsappLink } from "@/content/site";
import {
  handoffText,
  initialContactState,
  topics,
  type ContactField,
  type ContactValues,
} from "@/lib/contact";

/** Remounting the form is the simplest way to start a fresh message. */
export function ContactForm() {
  const [round, setRound] = useState(0);
  return <MessageForm key={round} onAnother={() => setRound((n) => n + 1)} />;
}

function MessageForm({ onAnother }: { onAnother: () => void }) {
  const [state, formAction, pending] = useActionState(sendMessage, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

  // Move focus to what changed: the first field to fix, or the result.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = Object.keys(state.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
  }, [state]);

  // Submitting through a transition (instead of letting the form post itself)
  // stops React from clearing the fields, so nothing typed is lost on an error.
  // Without JavaScript the form still posts to the same server action.
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.set("elapsed", String(Math.round(performance.now() - shownAt.current)));
    startTransition(() => formAction(data));
  }

  if (state.status === "sent") {
    const firstName = state.name.trim().split(/\s+/)[0] || "there";
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[10px] border border-rule p-6 sm:p-8">
        <h3 className="text-xl">Message sent</h3>
        <p className="mt-3 text-ink-2">
          Thanks, {firstName}. It&apos;s in my inbox, and I&apos;ll reply to{" "}
          <span className="text-ink">{state.email}</span>, usually within a day.
        </p>
        <button type="button" onClick={onAnother} className="btn btn-line mt-6">
          Write another message
        </button>
      </div>
    );
  }

  const values: Partial<ContactValues> = "values" in state ? state.values : {};
  const errors: Partial<Record<ContactField, string>> = state.status === "invalid" ? state.errors : {};

  return (
    <div>
      {(state.status === "unsent" || state.status === "limited") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mb-8 rounded-[10px] border border-madder p-5 sm:p-6">
          <p className="font-semibold text-ink">
            {state.status === "limited" ? "That's several messages in a few minutes." : "This message didn't go through."}
          </p>
          <p className="mt-2 text-ink-2">
            Your message is still below. Send it by email or WhatsApp instead, with everything you wrote already filled in.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn btn-solid" href={mailto(`${state.values.topic || "Hello"} from ${state.values.name}`, handoffText(state.values))}>
              Send by email
            </a>
            <a className="btn btn-line" href={whatsappLink(handoffText(state.values))} target="_blank" rel="noreferrer">
              Send on WhatsApp
            </a>
          </div>
        </div>
      )}

      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate={false} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" name="name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={120}
              defaultValue={values.name}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </Field>
          <Field label="Email" name="email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={160}
              defaultValue={values.email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>
        </div>

        <Field label="What it's about" name="topic">
          <select id="topic" name="topic" defaultValue={values.topic || topics[0]}>
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </Field>

        <Field label="Message" name="message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={4000}
            defaultValue={values.message}
            placeholder="What you're building, roughly when, and a budget range if you have one."
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>

        {/* People never see this field. Bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="website">Leave this empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="submit" className="btn btn-solid" disabled={pending}>
            {pending ? "Sending…" : "Send message"}
          </button>
          <p className="text-[0.875rem] text-ink-3">
            Goes straight to {site.email}.
          </p>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: ContactField;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && (
        <p id={`${name}-error`} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
