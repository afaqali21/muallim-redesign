"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { initialFormState, MSG, type FormState } from "@/lib/form-state";
import { FormMessage, Honeypot, SubmitButton, TextArea, TextField } from "./fields";

/**
 * Contact Us form — same fields as the live Contact Form 7 form.
 *
 * Messages are emailed to admin@muallimacademy.org by FormSubmit (https://formsubmit.co):
 * no account or API key. The very first submission makes FormSubmit send an
 * "Activate form" email to that address; click the link once and every later message
 * is delivered.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${site.email.label}`;
const MIN_FILL_MS = 2500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialFormState);
  const [pending, setPending] = useState(false);
  const openedAt = useRef(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("your-name");
    const email = get("your-email");
    const subject = get("your-subject");
    const message = get("your-message");

    const errors: Record<string, string> = {};
    if (!name) errors["your-name"] = MSG.required;
    if (!EMAIL_RE.test(email)) errors["your-email"] = MSG.email;
    if (!subject) errors["your-subject"] = MSG.required;
    if (Object.keys(errors).length) {
      setState({ status: "error", message: MSG.invalid, errors });
      return;
    }

    // Spam bots fill the hidden field or submit instantly: pretend it worked and send nothing.
    if (get("_honey") || Date.now() - openedAt.current < MIN_FILL_MS) {
      setState({ status: "success", message: MSG.sent });
      form.reset();
      return;
    }

    setPending(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          "Your name": name,
          "Your email": email,
          Subject: subject,
          "Your message": message,
          _subject: `Website contact: ${subject}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && String(json.success) === "true") {
        setState({ status: "success", message: MSG.sent });
        form.reset();
      } else {
        setState({ status: "error", message: MSG.failed });
      }
    } catch {
      setState({ status: "error", message: MSG.failed });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => {
        if (!openedAt.current) openedAt.current = Date.now();
      }}
      noValidate
      className="relative grid gap-5"
    >
      <TextField label="Your name" name="your-name" state={state} required autoComplete="name" maxLength={400} />
      <TextField
        label="Your email"
        name="your-email"
        type="email"
        state={state}
        required
        autoComplete="email"
        maxLength={400}
      />
      <TextField label="Subject" name="your-subject" state={state} required maxLength={400} />
      <TextArea label="Your message (optional)" name="your-message" state={state} maxLength={2000} />
      <Honeypot name="_honey" />
      <FormMessage state={state} />
      <div>
        <SubmitButton pending={pending}>Submit</SubmitButton>
      </div>
    </form>
  );
}
