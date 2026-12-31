"use client";

import { useState } from "react";

const TOPICS = [
  "Menu or price correction",
  "Spoiler tip",
  "General feedback",
  "Business or advertising",
  "Other",
];

export default function ContactForm({ email }) {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setState("sent");
        form.reset();
        return;
      }
      if (res.status === 503) {
        // Form delivery isn't switched on yet: open the visitor's email app with the message filled in.
        const subject = encodeURIComponent(`[${data.topic || "Contact"}] from ${data.name || "a reader"}`);
        const body = encodeURIComponent(`${data.message || ""}\n\n${data.name || ""}\n${data.email || ""}`);
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        setState("idle");
        return;
      }
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Something went wrong. Please email us instead.");
      setState("error");
    } catch {
      setError("Something went wrong. Please email us instead.");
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
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="form-note">We use your email only to reply to you. We never share it or add you to a list.</p>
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
