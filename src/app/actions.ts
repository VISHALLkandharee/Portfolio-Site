"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { site } from "@/content/site";
import { topics, type ContactState, type ContactValues } from "@/lib/contact";

/*
  Messages are delivered by email through Resend (https://resend.com).
  Configure in Vercel, Project Settings, Environment Variables:

    RESEND_API_KEY      required, without it the form offers email/WhatsApp instead
    CONTACT_TO_EMAIL    optional, defaults to the address shown on the site
    CONTACT_FROM_EMAIL  optional, defaults to Resend's shared test sender, which can
                        only deliver to the address you signed up to Resend with.
                        Verify vishallkumar.com in Resend to send from your domain.
*/

const schema = z.object({
  name: z.string().trim().min(2, { error: "Add your name so I know who I'm replying to." }).max(120),
  email: z
    .string()
    .trim()
    .max(160)
    .pipe(z.email({ error: "That email address looks incomplete. Check it and try again." })),
  topic: z.enum(topics).catch("Something else"),
  message: z
    .string()
    .trim()
    .min(10, { error: "Add a sentence or two about what you need." })
    .max(4000, { error: "That's over 4,000 characters. Trim it a little, or email me instead." }),
});

// Best effort only: serverless instances do not share memory. The honeypot and
// the timing check below stop most automated submissions on their own.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.size > 5000) recent.clear();
  if (hits.length >= MAX_PER_WINDOW) {
    recent.set(ip, hits);
    return true;
  }
  hits.push(now);
  recent.set(ip, hits);
  return false;
}

function readValues(formData: FormData): ContactValues {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { name: get("name"), email: get("email"), topic: get("topic"), message: get("message") };
}

async function deliver(values: z.infer<typeof schema>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY is not set, offering email/WhatsApp instead");
    return false;
  }

  const text = [
    `From: ${values.name} <${values.email}>`,
    `About: ${values.topic}`,
    "",
    values.message,
    "",
    "Sent from the contact form on vishallkumar.com. Reply to this email to answer them directly.",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact form <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: values.email,
        subject: `${values.topic}: message from ${values.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`[contact] Resend answered ${response.status}: ${await response.text()}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[contact] could not reach Resend", error);
    return false;
  }
}

export async function sendMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = readValues(formData);

  // Bots fill in every field, including this one, which people never see.
  const honeypot = formData.get("website");
  // Milliseconds between the form appearing and being sent, set by the browser.
  // Absent when JavaScript is off, which is fine.
  const elapsed = Number(formData.get("elapsed"));
  if ((typeof honeypot === "string" && honeypot.trim() !== "") || (elapsed > 0 && elapsed < 2500)) {
    return { status: "sent", name: values.name, email: values.email };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ContactValues;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return { status: "limited", values };
  }

  const delivered = await deliver(parsed.data);
  if (!delivered) {
    return { status: "unsent", values };
  }

  return { status: "sent", name: parsed.data.name, email: parsed.data.email };
}
