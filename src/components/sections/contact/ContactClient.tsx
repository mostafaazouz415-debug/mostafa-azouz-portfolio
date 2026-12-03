"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { prefersReducedMotion } from "@/lib/motion";
import { CheckIcon, CopyIcon, ArrowUpIcon, MailIcon, PenIcon, UserIcon } from "./icons";

type FormLabels = {
  name: string;
  namePh: string;
  email: string;
  emailPh: string;
  subject: string;
  subjectPh: string;
  message: string;
  messagePh: string;
  send: string;
  sending: string;
  sent: string;
  error: string;
  empty: string;
  mailSubject: string;
};

type Status = "idle" | "sending" | "sent" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form. Posts to Web3Forms, which emails every submission to Mostafa (name, email,
 * subject, message). Nothing is required: even an empty form is delivered, with "—" for blanks.
 * A visitor's valid email becomes the reply-to address. A hidden honeypot field stops bots.
 * Gives up after 20 s and shows the direct email instead of leaving the visitor waiting.
 */
export function ContactForm({
  email,
  endpoint,
  accessKey,
  labels: l,
  arrow,
}: {
  email: string;
  endpoint: string;
  accessKey: string;
  labels: FormLabels;
  arrow: ReactNode;
}) {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("botcheck")) return; // bot

    const visitorEmail = get("email");
    const subject = get("subject");
    const name = get("name");
    const payload: Record<string, string> = {
      access_key: accessKey,
      subject: subject ? `${l.mailSubject}: ${subject}` : l.mailSubject,
      from_name: name || "Portfolio visitor",
      name: name || l.empty,
      topic: subject || l.empty,
      message: get("message") || l.empty,
    };
    // only a real address becomes the reply-to; anything else is passed along as plain text
    if (EMAIL_RE.test(visitorEmail)) payload.email = visitorEmail;
    else payload.visitor_email = visitorEmail || l.empty;

    setStatus("sending");
    const ctrl = new AbortController();
    const timeout = window.setTimeout(() => ctrl.abort(), 20000);
    try {
      if (!accessKey) throw new Error("missing access key");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("not delivered");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  const message = status === "sent" ? l.sent : status === "error" ? l.error : "";

  const field = (name: string, label: string, ph: string, icon: ReactNode, type = "text", auto?: string) => (
    <label className="cf-field">
      <span className="cf-label">{label}</span>
      <span className="cf-control">
        <input className="cf-input" name={name} type={type} placeholder={ph} autoComplete={auto} data-cursor="hover" />
        <span className="cf-icon" aria-hidden="true">
          {icon}
        </span>
      </span>
    </label>
  );

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      {/* honeypot: invisible to people, bots fill it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="cf-honey" aria-hidden="true" />
      <div className="cf-row">
        {field("name", l.name, l.namePh, <UserIcon />, "text", "name")}
        {field("email", l.email, l.emailPh, <MailIcon />, "email", "email")}
      </div>
      {field("subject", l.subject, l.subjectPh, <PenIcon />)}
      <label className="cf-field">
        <span className="cf-label">{l.message}</span>
        <textarea className="cf-input cf-textarea" name="message" placeholder={l.messagePh} rows={5} data-cursor="hover" />
      </label>
      <div className="cf-actions">
        <button type="submit" className="btn btn-solid btn-press btn-arrowed" data-cursor="hover" disabled={status === "sending"} aria-busy={status === "sending"}>
          <span className="btn-text">{status === "sending" ? l.sending : l.send}</span>
          {arrow}
        </button>
        <p className="cf-sent" aria-live="polite" data-show={message ? true : undefined} data-tone={status === "error" ? "error" : undefined}>
          {message}
          {status === "error" && (
            <>
              {" "}
              <a href={`mailto:${email}`} className="cf-sent-link" lang="en" dir="ltr">
                {email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}

/** Older copy path for browsers / embedded views that block the async Clipboard API. */
function legacyCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  ta.remove();
  return ok;
}

/** The email in large type: clicking it copies the address and shows a short "Copied" state. */
export function CopyEmail({ email, copy, copied, label }: { email: string; copy: string; copied: string; label: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      ok = legacyCopy(email);
    }
    if (!ok) {
      // both copy paths blocked: open the mail app instead so the click still does something
      window.location.href = `mailto:${email}`;
      return;
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 2200);
  };

  return (
    <button type="button" className="contact-copy" data-copied={done || undefined} data-cursor="hover" onClick={onCopy} aria-label={`${label}: ${email}`}>
      <span className="contact-copy-email" lang="en" dir="ltr">
        {email}
      </span>
      <span className="contact-copy-chip" aria-hidden="true">
        <span className="contact-copy-state contact-copy-state--idle">
          <CopyIcon />
          {copy}
        </span>
        <span className="contact-copy-state contact-copy-state--done">
          <CheckIcon />
          {copied}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {done ? copied : ""}
      </span>
    </button>
  );
}

/** Circle button at the very end of the page; scrolls back to the hero through Lenis. */
export function BackToTop({ label }: { label: string }) {
  const lenis = useLenis();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("top");
    if (!target) return;
    e.preventDefault();
    if (lenis && !prefersReducedMotion()) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    target.focus({ preventScroll: true });
  };
  return (
    <a href="#top" className="contact-top" data-cursor="hover" onClick={onClick} aria-label={label}>
      <span className="contact-top-arrow contact-top-arrow--out">
        <ArrowUpIcon />
      </span>
      <span className="contact-top-arrow contact-top-arrow--in">
        <ArrowUpIcon />
      </span>
    </a>
  );
}
