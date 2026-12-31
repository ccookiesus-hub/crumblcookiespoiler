"use client";

import { useState } from "react";

const TOPICS = [
  "Menu or price correction",
  "Spoiler tip",
  "General feedback",
  "Business or advertising",
  "Other",
];

export default function ContactForm({ email, accessKey }) {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.botcheck) return; // spam trap filled in
    setState("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Crumbl Cookie Spoiler] ${data.topic} from ${data.name}`,
          from_name: "Crumbl Cookie Spoiler contact form",
          name: data.name,
          email: data.email,
          replyto: data.email,
          topic: data.topic,
          message: data.message,
          page: "crumblcookiespoiler.com/contact",
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.success !== false) {
        setState("sent");
        form.reset();
        return;
      }
      setError("We couldn't send your message right now. Please email us instead:");
      setState("error");
    } catch {
      setError("We couldn't send your message right now. Please email us instead:");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-done" role="status">
        <p className="form-done-title">Thanks, your message is on its way.</p>
        <p>We usually reply within 48 hours, Monday to Friday.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field-row">
        <label className="field">
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" required maxLength={120} />
        </label>
      </div>
      <label className="field">
        <span>Topic</span>
        <select name="topic" required defaultValue="">
          <option value="" disabled>
            Select a topic…
          </option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          rows={6}
          required
          maxLength={4000}
          placeholder="For a correction, tell us the page and what's wrong. For a spoiler tip, add a link or where you saw it."
        />
      </label>
      {/* Spam trap: people never see or fill this field. */}
      <label className="hp" aria-hidden="true">
        Leave this empty
        <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="form-note">
        We use your email only to reply to you. We never share it or add you to a list. By sending, you agree
        to our <a href="/terms-of-service">Terms of Service</a> and <a href="/privacy-policy">Privacy Policy</a>.
      </p>
      {state === "error" && (
        <p className="form-error" role="alert">
          {error} <a href={`mailto:${email}`}>{email}</a>
        </p>
      )}
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
