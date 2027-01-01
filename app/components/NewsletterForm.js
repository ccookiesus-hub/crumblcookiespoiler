"use client";

import { useState } from "react";
import { WEB3FORMS_KEY } from "../../lib/site";

export default function NewsletterForm() {
  const [state, setState] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "[Crumbl Cookie Spoiler] Weekly lineup signup",
          from_name: "Crumbl Cookie Spoiler signup",
          email: data.get("email"),
          message: "Please add me to the weekly lineup email.",
        }),
      });
      const json = await res.json();
      setState(json.success ? "done" : "error");
      if (json.success) form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="signup-done">You're on the list. Look for the lineup on Sunday evening.</p>;
  }

  return (
    <form className="signup-form" onSubmit={onSubmit}>
      <label htmlFor="signup-email" className="sr-only">
        Email address
      </label>
      <input id="signup-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send me the lineup"}
      </button>
      {state === "error" && <p className="signup-error">Something went wrong. Please try again.</p>}
      <p className="signup-note">
        One email a week. Unsubscribe anytime. See our <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </form>
  );
}
