"use client";

import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    icon: "📅",
    title: "Calendrier de plantation",
    description:
      "Sais exactement quoi planter et quand, selon ta région et la saison.",
    accent: "from-emerald-500/20 to-emerald-600/5",
    ring: "ring-emerald-200/60",
  },
  {
    icon: "💧",
    title: "Rappels d'arrosage intelligents",
    description:
      "Ne laisse plus jamais une plante mourir de soif. Des rappels personnalisés selon chaque plante.",
    accent: "from-teal-500/20 to-cyan-600/5",
    ring: "ring-teal-200/60",
  },
  {
    icon: "🌿",
    title: "Identification de plantes par IA",
    description:
      "Prends une photo, notre IA identifie ta plante et te donne des conseils instantanément.",
    accent: "from-lime-500/20 to-green-600/5",
    ring: "ring-lime-200/60",
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`group relative rounded-2xl bg-white p-8 shadow-md shadow-emerald-900/5 ring-1 ring-emerald-100 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10 ${feature.ring} ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r ${feature.accent}`}
        aria-hidden="true"
      />

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${feature.accent} text-2xl transition-transform duration-300 group-hover:scale-110`}
        aria-hidden="true"
      >
        {feature.icon}
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight text-zinc-900">
        {feature.title}
      </h3>

      <p className="mt-3 text-base leading-relaxed text-zinc-600">
        {feature.description}
      </p>
    </article>
  );
}

export default function FeaturesSection() {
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
      id="features"
      aria-labelledby="features-title"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-green-50/80 to-emerald-50 px-6 py-24"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-teal-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div
          ref={headerRef}
          className={`mx-auto mb-16 max-w-2xl text-center transition-all duration-700 ease-out ${
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-sm font-medium tracking-widest text-emerald-700/80 uppercase">
            Fonctionnalités
          </p>
          <h2
            id="features-title"
            className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl"
          >
            Tout ce qu&apos;il te faut pour réussir ton jardin
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
