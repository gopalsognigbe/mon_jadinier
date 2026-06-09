"use client";

import { useEffect, useRef, useState } from "react";

const PLANS = [
  {
    icon: "🌱",
    name: "Starter",
    price: "Gratuit",
    period: null,
    popular: false,
    features: [
      "1 jardin",
      "Calendrier de plantation basique",
      "Rappels d'arrosage (3 plantes max)",
    ],
    cta: "Commencer gratuitement",
    variant: "outline",
  },
  {
    icon: "🌿",
    name: "Pro",
    price: "9€",
    period: "/mois",
    popular: true,
    features: [
      "Jardins illimités",
      "Calendrier complet personnalisé",
      "Rappels illimités",
      "Suivi des récoltes",
    ],
    cta: "Essayer 14 jours gratuit",
    variant: "primary",
  },
  {
    icon: "🌳",
    name: "Expert",
    price: "19€",
    period: "/mois",
    popular: false,
    features: [
      "Tout le plan Pro",
      "Identification de plantes par IA",
      "Assistant IA personnel",
      "Support prioritaire",
    ],
    cta: "Devenir Expert",
    variant: "dark",
  },
];

function CheckIcon({ className = "text-emerald-500" }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PricingCard({ plan, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isPro = plan.popular;

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      } hover:-translate-y-3`}
      style={{ transitionDelay: visible ? `${index * 120}ms` : "0ms" }}
    >
      <article
        className={`relative flex flex-col rounded-2xl transition-shadow duration-300 ${
          isPro
            ? "z-10 bg-gradient-to-b from-emerald-600 to-emerald-700 p-8 text-white shadow-2xl shadow-emerald-900/25 group-hover:shadow-emerald-900/40 md:scale-105 md:p-10"
            : "bg-white p-8 shadow-md shadow-emerald-900/5 ring-1 ring-emerald-100 group-hover:shadow-xl group-hover:shadow-emerald-900/10 group-hover:ring-emerald-300"
        }`}
      >
      {plan.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-semibold tracking-wide text-emerald-700 uppercase shadow-md transition-transform duration-300 group-hover:scale-105">
          Le plus populaire
        </span>
      )}

      <div className="flex items-center gap-3">
        <span className="text-3xl" aria-hidden="true">
          {plan.icon}
        </span>
        <h3
          className={`text-xl font-bold tracking-tight ${isPro ? "text-white" : "text-zinc-900"}`}
        >
          {plan.name}
        </h3>
      </div>

      <div className="mt-6 flex items-baseline gap-1">
        <span
          className={`text-4xl font-bold tracking-tight ${isPro ? "text-white" : "text-zinc-900"}`}
        >
          {plan.price}
        </span>
        {plan.period && (
          <span className={isPro ? "text-emerald-100" : "text-zinc-500"}>
            {plan.period}
          </span>
        )}
      </div>

      <ul className="mt-8 flex flex-1 flex-col gap-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <CheckIcon className={isPro ? "text-emerald-200" : "text-emerald-500"} />
            <span
              className={`text-sm leading-relaxed ${isPro ? "text-emerald-50" : "text-zinc-600"}`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href="#waitlist"
        className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-all duration-300 group-hover:scale-[1.02] ${
          plan.variant === "primary"
            ? "bg-white text-emerald-700 hover:bg-emerald-50"
            : plan.variant === "dark"
              ? "bg-zinc-900 text-white hover:bg-zinc-800"
              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
        }`}
      >
        {plan.cta}
      </a>
    </article>
    </div>
  );
}

export default function PricingSection() {
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeaderVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div
          ref={headerRef}
          className={`mx-auto mb-16 max-w-2xl text-center transition-all duration-700 ease-out ${
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-sm font-medium tracking-widest text-emerald-700/80 uppercase">
            Tarifs
          </p>
          <h2
            id="pricing-title"
            className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl"
          >
            Un plan pour chaque jardinier
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Commence gratuitement, passe au niveau supérieur quand ton jardin
            grandit.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 md:gap-6">
          {PLANS.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
