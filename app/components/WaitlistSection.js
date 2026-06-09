"use client";

import { useEffect, useRef, useState } from "react";

export default function WaitlistSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-title"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-zinc-950 to-black px-6 py-28 text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=80&fit=crop')",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={sectionRef}
        className={`relative z-10 mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <h2
          id="waitlist-title"
          className="text-4xl font-bold tracking-tight md:text-5xl"
        >
          Rejoins les premiers jardiniers 🌱
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-zinc-300 md:text-xl">
          Lance-toi avant tout le monde.
          <br />
          Les 500 premiers inscrits obtiennent 3 mois offerts.
        </p>

        <div className="mx-auto mt-12 max-w-lg rounded-2xl bg-white/5 p-6 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur-sm md:p-8">
          {submitted ? (
            <p className="py-4 text-lg font-medium text-emerald-300">
              Merci ! Tu es sur la liste d&apos;attente 🌿
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <label htmlFor="waitlist-email" className="sr-only">
                Adresse email
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ton@email.com"
                className="flex-1 rounded-full border border-white/10 bg-white/10 px-5 py-3.5 text-white placeholder:text-zinc-400 transition-colors focus:border-emerald-400/50 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-emerald-900 shadow-lg shadow-black/20 transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-50"
              >
                Je rejoins la liste
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-sm text-zinc-400">
          Pas de spam. Désabonne-toi à tout moment.
        </p>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-200 ring-1 ring-emerald-400/20">
          🌿 1 247 jardiniers déjà inscrits
        </p>
      </div>
    </section>
  );
}
