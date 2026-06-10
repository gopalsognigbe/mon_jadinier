"use client";

import { useEffect, useRef, useState } from "react";

const imageUrl = (id) =>
  `https://images.unsplash.com/photo-${id}?w=800&h=800&fit=crop&auto=format&q=80`;

function IconCalendarAlert() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 9h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M12 13.5v3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="12" cy="11" r="0.9" fill="currentColor" />
    </svg>
  );
}

function IconWaterAlert() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M12 3c3.5 4.2 6 7.4 6 10.5a6 6 0 1 1-12 0C6 10.4 8.5 7.2 12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M12 11v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="12" cy="16.5" r=".9" fill="currentColor" />
    </svg>
  );
}

function IconHarvestLoss() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M6 8h12l-1.2 11H7.2L6 8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4 8h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M10 12l4 4M14 12l-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function IconCalendarSmart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 9h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M8.5 14.5l2 2 5-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSmartReminders() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M12 3c3.5 4.2 6 7.4 6 10.5a6 6 0 1 1-12 0C6 10.4 8.5 7.2 12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 3.5a5 5 0 0 1 3.8 6.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="4.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function IconGrowthSteps() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path d="M4 19h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M7 15V11M12 15V8M17 15v-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 8c0-3 2-5 4-5 1.5 0 2.5.8 3 2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="19" cy="5" r="1.5" fill="currentColor" />
    </svg>
  );
}

const ICONS = {
  calendarAlert: IconCalendarAlert,
  waterAlert: IconWaterAlert,
  harvestLoss: IconHarvestLoss,
  calendarSmart: IconCalendarSmart,
  smartReminders: IconSmartReminders,
  growthSteps: IconGrowthSteps,
};

const ITEMS = [
  {
    type: "problem",
    icon: "calendarAlert",
    title: "Pas de repères saisonniers",
    description:
      "Les jardiniers amateurs ne savent pas quoi planter selon la saison.",
    image: imageUrl("1621460248083-6271cc4437a8"),
    imageAlt: "Personne plantant des semis dans un carré potager",
  },
  {
    type: "problem",
    icon: "waterAlert",
    title: "Arrosage au feeling",
    description: "Ils oublient d'arroser ou arrosent trop.",
    image: imageUrl("1764666429928-d0e5e0789179"),
    imageAlt: "Plantes fanées et fleurs séchées par manque d'arrosage",
  },
  {
    type: "problem",
    icon: "harvestLoss",
    title: "Récoltes perdues",
    description: "Ils perdent leurs récoltes par manque de suivi.",
    image: imageUrl("1766869447929-a25bc67bb8c2"),
    imageAlt: "Légume pourri au sol, récolte gâchée",
  },
  {
    type: "solution",
    icon: "calendarSmart",
    title: "Calendrier personnalisé",
    description:
      "Un calendrier de plantation adapté à ta région et à ton climat.",
    image: imageUrl("1578440858334-e9a37b3a403e"),
    imageAlt: "Carnet de jardinage et plantes pour planifier les semis",
  },
  {
    type: "solution",
    icon: "smartReminders",
    title: "Rappels intelligents",
    description:
      "Des rappels d'arrosage au bon moment, selon la météo et tes plantes.",
    image: imageUrl("1645111094156-fc33bbf48b2e"),
    imageAlt: "Personne arrosant des fleurs avec un arrosoir",
  },
  {
    type: "solution",
    icon: "growthSteps",
    title: "Suivi étape par étape",
    description:
      "Un guide de récolte du semis à l'assiette, pour ne rien rater.",
    image: imageUrl("1631021967261-c57ee4dfa9bb"),
    imageAlt: "Tomates rouges et jaunes dans un panier en osier",
  },
];

function ScrollReveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function ProblemSolutionRow({ item, imageRight, index }) {
  const isProblem = item.type === "problem";
  const Icon = ICONS[item.icon];
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <ScrollReveal>
      <div
        className={`group flex flex-col items-center gap-10 md:flex-row md:gap-16 ${
          imageRight ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="w-full flex-1">
          <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-emerald-950/10 ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-[1.02]">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="aspect-square w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isProblem
                  ? "from-rose-950/25 via-transparent to-transparent"
                  : "from-emerald-950/25 via-transparent to-transparent"
              }`}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="w-full flex-1">
          <div
            className={`relative overflow-hidden rounded-3xl border p-8 shadow-lg backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl md:p-10 ${
              isProblem
                ? "border-rose-100/80 bg-gradient-to-br from-white via-rose-50/40 to-white shadow-rose-900/5 group-hover:shadow-rose-900/10"
                : "border-emerald-100/80 bg-gradient-to-br from-white via-emerald-50/50 to-white shadow-emerald-900/5 group-hover:shadow-emerald-900/10"
            }`}
          >
            <span
              className={`pointer-events-none absolute -right-2 -top-4 font-[family-name:var(--font-playfair)] text-7xl font-bold leading-none select-none ${
                isProblem ? "text-rose-100" : "text-emerald-100"
              }`}
              aria-hidden="true"
            >
              {indexLabel}
            </span>

            <div
              className={`absolute left-0 top-8 h-12 w-1 rounded-r-full ${
                isProblem ? "bg-rose-400" : "bg-emerald-500"
              }`}
              aria-hidden="true"
            />

            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                  isProblem
                    ? "bg-rose-50 text-rose-600 ring-rose-100"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-100"
                }`}
              >
                <Icon />
              </div>
              <span
                className={`rounded-full px-3 py-1 font-[family-name:var(--font-inter)] text-xs font-semibold tracking-wider uppercase ${
                  isProblem
                    ? "bg-rose-100/80 text-rose-700"
                    : "bg-emerald-100/80 text-emerald-800"
                }`}
              >
                {isProblem ? "Problème" : "Solution"}
              </span>
            </div>

            <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 font-[family-name:var(--font-inter)] text-base leading-relaxed text-zinc-600 md:text-lg">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function ProblemSolutionSection() {
  return (
    <section
      id="probleme-solution"
      aria-labelledby="probleme-solution-title"
      className="relative overflow-hidden px-6 py-24 font-[family-name:var(--font-inter)] text-zinc-900"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1597201278257-3687be27d954?w=1920&q=80&fit=crop')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-white/90" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-emerald-700/80 uppercase">
              Problème &amp; Solution
            </p>
            <h2
              id="probleme-solution-title"
              className="mt-5 font-[family-name:var(--font-playfair)] text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl lg:text-6xl"
            >
              Conçu pour cultiver plus intelligemment
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
              Six étapes pour passer du jardinage au hasard à une culture
              maîtrisée, saison après saison.
            </p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-24 md:gap-28">
          {ITEMS.map((item, index) => (
            <ProblemSolutionRow
              key={item.title}
              item={item}
              imageRight={index % 2 === 0}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
