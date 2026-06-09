"use client";

import { useEffect, useRef, useState } from "react";

const imageUrl = (id) =>
  `https://images.unsplash.com/photo-${id}?w=800&h=800&fit=crop&auto=format&q=80`;

const ITEMS = [
  {
    icon: "❌",
    title: "Pas de repères saisonniers",
    description:
      "Les jardiniers amateurs ne savent pas quoi planter selon la saison.",
    image: imageUrl("1621460248083-6271cc4437a8"),
    imageAlt: "Personne plantant des semis dans un carré potager",
  },
  {
    icon: "❌",
    title: "Arrosage au feeling",
    description: "Ils oublient d'arroser ou arrosent trop.",
    image: imageUrl("1764666429928-d0e5e0789179"),
    imageAlt: "Plantes fanées et fleurs séchées par manque d'arrosage",
  },
  {
    icon: "❌",
    title: "Récoltes perdues",
    description: "Ils perdent leurs récoltes par manque de suivi.",
    image: imageUrl("1766869447929-a25bc67bb8c2"),
    imageAlt: "Légume pourri au sol, récolte gâchée",
  },
  {
    icon: "✅",
    title: "Calendrier personnalisé",
    description:
      "Un calendrier de plantation adapté à ta région et à ton climat.",
    image: imageUrl("1578440858334-e9a37b3a403e"),
    imageAlt: "Carnet de jardinage et plantes pour planifier les semis",
  },
  {
    icon: "✅",
    title: "Rappels intelligents",
    description:
      "Des rappels d'arrosage au bon moment, selon la météo et tes plantes.",
    image: imageUrl("1645111094156-fc33bbf48b2e"),
    imageAlt: "Personne arrosant des fleurs avec un arrosoir",
  },
  {
    icon: "✅",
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
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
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

function ProblemSolutionRow({ item, imageRight }) {
  return (
    <ScrollReveal>
      <div
        className={`flex flex-col items-center gap-10 md:flex-row md:gap-16 ${
          imageRight ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="w-full flex-1">
          <div className="overflow-hidden rounded-2xl shadow-lg shadow-black/10">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="aspect-square w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="w-full flex-1">
          <div className="rounded-2xl bg-white/95 p-8 shadow-lg shadow-black/5 backdrop-blur-sm md:p-10">
            <span className="text-2xl" aria-hidden="true">
              {item.icon}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
              {item.title}
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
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
      className="relative overflow-hidden px-6 py-24 text-zinc-900"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1597201278257-3687be27d954?w=1920&q=80&fit=crop')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-white/88" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
              Problème &amp; Solution
            </p>
            <h2
              id="probleme-solution-title"
              className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl"
            >
              Conçu pour cultiver plus intelligemment
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-24 md:gap-32">
          {ITEMS.map((item, index) => (
            <ProblemSolutionRow
              key={item.title}
              item={item}
              imageRight={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
