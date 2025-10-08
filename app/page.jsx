"use client";

import CTASection from "@/components/section";
import Hero from "@/components/hero";
import PracticeAreas from "@/components/practiceAreas";
import OurTeam from "@/components/ourTeam";
import AboutSmall from "@/components/aboutSmall";

export default function HomePage() {
  return (
    <main className="bg-neutral-50 text-neutral-900">
      <Hero />
      <OurTeam />
      <AboutSmall/>
      <section id="practice">
        <PracticeAreas />
      </section>
      <CTASection />
    </main>
  );
}
