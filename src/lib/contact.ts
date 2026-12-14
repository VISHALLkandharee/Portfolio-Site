/** Shared between the contact form (client) and its server action. */

export const topics = ["Freelance project", "Full-time role", "Contract work", "Something else"] as const;
export type Topic = (typeof topics)[number];

export type ContactValues = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export type ContactField = keyof ContactValues;

export type ContactState =
  | { status: "idle" }
  | { status: "sent"; name: string; email: string }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>>; values: ContactValues }
  | { status: "limited"; values: ContactValues }
  /** The message could not be delivered: the form offers email and WhatsApp instead. */
  | { status: "unsent"; values: ContactValues };

export const initialContactState: ContactState = { status: "idle" };

/** The text used when a visitor hands their message over to email or WhatsApp. */
export function handoffText(values: ContactValues) {
  return [
    "Hi Vishal,",
    "",
    values.message,
    "",
    `${values.name}`,
    `${values.email}`,
  ].join("\n");
}
