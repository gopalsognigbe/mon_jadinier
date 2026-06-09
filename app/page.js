import HeroCarousel from "./components/HeroCarousel";
import ProblemSolutionSection from "./components/ProblemSolutionSection";
import FeaturesSection from "./components/FeaturesSection";
import PricingSection from "./components/PricingSection";
import WaitlistSection from "./components/WaitlistSection";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section
          id="hero"
          aria-labelledby="hero-title"
          className="relative overflow-hidden text-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1713383658268-6b9bd03beb19?w=1920&q=80&fit=crop')",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-16 text-center">
            <p className="mb-6 text-sm text-zinc-400">
              Bientôt disponible — inscris-toi à la liste d&apos;attente
            </p>

            <h1
              id="hero-title"
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl"
            >
              Cultive ton jardin avec intelligence
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
              MonJardinier te dit quoi planter, quand arroser et quand récolter,
              adapté à ta région.
            </p>

            <a
              href="#waitlist"
              className="mt-10 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Rejoindre la liste d&apos;attente
            </a>
          </div>

          <div className="relative z-10">
            <HeroCarousel />
          </div>
        </section>

        <ProblemSolutionSection />

        <FeaturesSection />

        <PricingSection />

        <WaitlistSection />
      </main>

      <Footer />
    </>
  );
}
