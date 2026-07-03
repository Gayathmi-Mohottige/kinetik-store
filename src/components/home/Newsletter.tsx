"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    const { error } = await supabase.from("subscribers").insert({ email });
    // Treat "already subscribed" (unique violation) as success from the user's perspective.
    setStatus(error && error.code !== "23505" ? "error" : "submitted");
  }

  return (
    <section className="relative overflow-hidden bg-volt py-20">
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute inset-x-0 -bottom-6 select-none text-center text-[22vw] leading-none text-transparent sm:-bottom-10"
        style={{ WebkitTextStroke: "1.5px rgba(11,11,13,0.08)" }}
      >
        KINETIK
      </span>

      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="display text-3xl sm:text-4xl">Get 10% off your first order</h2>
        <p className="mt-3 text-sm text-ink/70">
          Sign up for early access to new drops and members-only pricing.
        </p>

        {status === "submitted" ? (
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider">
            You&apos;re in — check your inbox.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-ink bg-paper px-4 py-3 text-sm text-ink outline-none placeholder:text-ash"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="whitespace-nowrap bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke disabled:opacity-60"
            >
              {status === "submitting" ? "Signing up..." : "Sign up"}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-4 text-xs font-semibold text-red-700">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </section>
  );
}
