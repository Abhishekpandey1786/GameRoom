"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const topics = ["Product question", "Order help", "Shipping", "Returns and refunds", "Other"];

const field =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-white placeholder:text-muted focus:border-accent focus:outline-none";

export default function ContactForm({ email = "support@yourdomain.com" }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `${d.get("topic")} - ${d.get("name")}`;
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nOrder number: ${d.get("order") || "N/A"}\n\n${d.get("message")}`;
    // Ye user ki email app khol deta hai (koi backend nahi chahiye)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-line bg-panel p-8 text-center" role="status">
        <CheckCircle2 size={44} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-white">Your email app should be open</h2>
        <p className="mt-2 text-muted">
          Press send in your email app to deliver your message. If nothing opened, write to us at{" "}
          <a href={`mailto:${email}`} className="text-accent underline">{email}</a>.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-lg border border-line px-5 py-2.5 font-semibold text-white hover:bg-white/5"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-xl border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold text-white">Name</label>
          <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-semibold text-white">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="topic" className="mb-2 block font-semibold text-white">Topic</label>
          <select id="topic" name="topic" className={field} defaultValue={topics[0]}>
            {topics.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="order" className="mb-2 block font-semibold text-white">
            Order number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="order" name="order" className={field} placeholder="If you have one" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-semibold text-white">Message</label>
        <textarea id="message" name="message" rows={6} required className={field} placeholder="How can we help?" />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110"
      >
        <Send size={18} aria-hidden="true" />
        Send message
      </button>
      <p className="text-sm text-muted">
        Submitting opens your email app with your message ready to send. We never share your details.
      </p>
    </form>
  );
}