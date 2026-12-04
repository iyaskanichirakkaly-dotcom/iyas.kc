"use client";

import { useState, type FormEvent } from "react";
import { profile, projectTypes } from "@/lib/content";

const field =
  "mt-2 block w-full rounded-xl border border-line bg-void px-4 py-3 text-ink placeholder:text-dim transition focus:border-white/50 focus:outline-none";

/** No backend: composes the enquiry into the visitor's mail app. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Project type: ${f.get("type")}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    const subject = `Project enquiry: ${f.get("type")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[15px]">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-[15px]">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="text-[15px]">
        What do you need?
        <select name="type" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose a service
          </option>
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="text-[15px]">
        Tell me about the project
        <textarea name="message" required rows={5} className={field} placeholder="Your brand, your goal, and when you'd like to start." />
      </label>
      <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 font-medium text-void transition hover:bg-white">
        Send enquiry
      </button>
      <p className="text-[14px] text-dim" aria-live="polite">
        {sent ? "Your mail app should have opened with the message ready to send." : "This opens your mail app with the message filled in."}
      </p>
    </form>
  );
}
