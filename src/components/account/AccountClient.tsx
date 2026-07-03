"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { getOrders, type OrderRecord } from "@/lib/orders";
import { lkr } from "@/lib/format";

type Mode = "sign-in" | "sign-up";

export default function AccountClient() {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingSession(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (checkingSession) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8" aria-busy="true">
        <h1 className="display text-4xl sm:text-5xl">Account</h1>
        <div className="mt-10 animate-pulse space-y-4">
          <div className="h-10 bg-line" />
          <div className="h-12 bg-line" />
          <div className="h-12 bg-line" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="display text-4xl sm:text-5xl">Account</h1>
      {session ? <Dashboard session={session} /> : <AuthForm />}
    </div>
  );
}

function AuthForm() {
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === "sign-up") {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) throw signUpError;
        setMessage("Check your inbox to confirm your email, then sign in.");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10">
      <div className="flex border-b border-line">
        <button
          onClick={() => setMode("sign-in")}
          className={`flex-1 border-b-2 py-3 text-xs font-semibold uppercase tracking-wider ${
            mode === "sign-in" ? "border-ink text-ink" : "border-transparent text-ash"
          }`}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("sign-up")}
          className={`flex-1 border-b-2 py-3 text-xs font-semibold uppercase tracking-wider ${
            mode === "sign-up" ? "border-ink text-ink" : "border-transparent text-ash"
          }`}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="account-email" className="sr-only">
            Email
          </label>
          <input
            id="account-email"
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
        </div>
        <div>
          <label htmlFor="account-password" className="sr-only">
            Password
          </label>
          <input
            id="account-password"
            required
            type="password"
            minLength={6}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
        </div>

        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
        {message && <p className="text-sm font-semibold text-ink">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke disabled:opacity-60"
        >
          {loading ? "Please wait..." : mode === "sign-in" ? "Sign in" : "Create account"}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ session }: { session: Session }) {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    getOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoadingOrders(false));
  }, []);

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between border-b border-line pb-6">
        <p className="text-sm text-ash">
          Signed in as <span className="font-semibold text-ink">{session.user.email}</span>
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="text-xs font-semibold uppercase tracking-wider text-ash hover:text-ink"
        >
          Sign out
        </button>
      </div>

      <h2 className="mt-10 text-xs font-semibold uppercase tracking-wider text-ash">
        Order history
      </h2>

      {loadingOrders ? (
        <p className="mt-4 text-sm text-ash">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="mt-4 text-sm text-ash">You haven&apos;t placed any orders yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {orders.map((order) => (
            <li key={order.id} className="py-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{order.order_number}</p>
                  <p className="mt-0.5 text-xs text-ash">
                    {new Date(order.created_at).toLocaleDateString("en-LK", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {order.payment_method === "card" ? "Card" : "Pay on delivery"} ·{" "}
                    {order.status}
                  </p>
                </div>
                <p className="text-sm font-semibold">{lkr(order.total)}</p>
              </div>
              <ul className="mt-3 space-y-1">
                {order.items.map((item) => (
                  <li key={item.id} className="text-xs text-ash">
                    {item.qty}× {item.name} ({item.color}, {item.size})
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
