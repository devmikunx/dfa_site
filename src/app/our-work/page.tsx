import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ORG_STRUCTURES, REACH_PILLARS, GIC_PILLARS } from "@/data/arms";
import { collectivePurposePhrases } from "@/data/our-work";

export const metadata: Metadata = {
  title: "Our Work | De Future Audacious",
  description:
    "Explore the nine organisational arms of De Future Audacious (DFA) across its Internal, Intermediary and Impact structures.",
};

const internalStructure = ORG_STRUCTURES.find((s) => s.id === "internal")!;
const intermediaryStructure = ORG_STRUCTURES.find(
  (s) => s.id === "intermediary",
)!;
const impactStructure = ORG_STRUCTURES.find((s) => s.id === "impact")!;

function OurWorkHeroSection() {
  return (
    <section className="pt-24 sm:pt-28 md:pt-36 pb-10 md:pb-16 bg-[#174D3A]">
      <Container>
        <Eyebrow light className="mb-3 sm:mb-4">
          Our Work
        </Eyebrow>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display font-800 text-[28px] sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.08] sm:leading-[1.03] text-[#F0F0E4]">
              Nine Arms. Three Structures.
              <span className="block text-[#A8C77D] mt-1 sm:mt-0">
                One Shared Purpose.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="font-body text-base md:text-[17px] text-[#F0F0E4]/85 leading-relaxed">
              De Future Audacious operates through nine organisational arms
              grouped across three major classifications. Each plays a distinct
              role in building people, advancing knowledge and strengthening
              communities.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}



function InternalStructureSection() {
  return (
    <section
      id="internal"
      className="py-16 md:py-20 bg-[#174D3A] scroll-mt-20"
    >
      <Container>
        {/* Top Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#F0F0E4]/15">
          <div className="lg:col-span-7">
            <Eyebrow light className="mb-3">
              Structure A
            </Eyebrow>
            <h2 className="section-heading text-[#F5D827]">
              {internalStructure.label}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-base md:text-[17px] text-[#F0F0E4]/85 leading-relaxed">
              {internalStructure.description}
            </p>
          </div>
        </div>

        {/* Governance Ledger Rows */}
        <div>
          {internalStructure.arms.map((arm) => (
            <article
              key={arm.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 py-6 md:py-9 border-b border-[#F0F0E4]/15 items-start"
            >
              {/* Arm Identity */}
              <div className="lg:col-span-4">
                <h3 className="font-display font-700 text-xl md:text-2xl text-[#F0F0E4] uppercase leading-tight">
                  {arm.name}
                </h3>
              </div>

              {/* Arm Description */}
              <div className="lg:col-span-8">
                <p className="font-body text-base md:text-[17px] text-[#F0F0E4]/85 leading-relaxed">
                  {arm.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function IntermediaryStructureSection() {
  return (
    <section
      id="intermediary"
      className="py-14 sm:py-20 md:py-24 bg-[#F0F0E4] scroll-mt-20"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end pb-8 md:pb-10 border-b border-[#174D3A]/15 mb-10 md:mb-14">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-3">Structure B</Eyebrow>
            <h2 className="section-heading text-[#174D3A]">
              {intermediaryStructure.label}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-base md:text-[17px] text-[#174D3A]/85 leading-relaxed">
              {intermediaryStructure.description}
            </p>
          </div>
        </div>

        {/* Arms List */}
        <div className="divide-y divide-[#174D3A]/15">
          {intermediaryStructure.arms.map((arm) => (
            <article
              key={arm.id}
              className="py-8 sm:py-10 lg:py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Title + Description */}
              <div className="lg:col-span-6">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl md:text-[28px] text-[#174D3A] uppercase leading-tight mb-3">
                  {arm.name}
                </h3>
                <p className="font-body text-[15px] sm:text-base md:text-[17px] text-[#174D3A]/85 leading-relaxed">
                  {arm.description}
                </p>
              </div>

              {/* Right Column: Plain Focus Areas */}
              {arm.focusAreas && arm.focusAreas.length > 0 && (
                <div className="lg:col-span-6 lg:pt-1">
                  <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[#174D3A]/60 font-bold mb-4">
                    Key Focus Areas
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                    {arm.focusAreas.map((area, i) => (
                      <li key={area} className="flex items-start gap-2.5">
                        <span className="font-display font-bold text-xs sm:text-sm text-[#174D3A]/50 shrink-0 mt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-body text-sm sm:text-[15px] font-medium text-[#174D3A]/90 leading-snug">
                          {area}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ReachArmSection() {
  return (
    <div className="py-16 md:py-20 bg-[#F0F0E4]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12">
          <div className="lg:col-span-12">
            <span className="block font-display font-700 text-sm tracking-widest uppercase text-[#174D3A]/75 mb-2">
              SHIFT
            </span>
            <h3 className="section-heading text-[#174D3A] mb-2">REACH</h3>
            <p className="font-display font-700 text-base md:text-lg text-[#174D3A]/75 uppercase mb-4 leading-snug">
              Reaching and Empowering All through Community Health and Human
              Development
            </p>
            <p className="font-body text-base md:text-[17px] text-[#174D3A]/85 leading-relaxed mb-6">
              {impactStructure.arms[0].description}
            </p>

            <p className="font-display font-700 text-base md:text-lg text-[#174D3A] uppercase tracking-wide">
              Healthier People. Stronger Communities. Brighter Futures.
            </p>
          </div>
        </div>

        {/* REACH Focus Pillars */}
        <div className="pt-8">
          <p className="font-display font-800 text-sm sm:text-base tracking-widest uppercase text-[#174D3A]/80 mb-6">
            REACH: Three Focus Pillars
          </p>

          <div className="border-t border-[#174D3A]/20">
            {REACH_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-7 border-b border-[#174D3A]/20 items-start"
              >
                <div className="lg:col-span-5 flex flex-col gap-1.5 lg:flex-row lg:items-baseline lg:gap-4">
                  <span className="font-display font-800 text-lg lg:text-2xl text-[#174D3A]/55 leading-none flex-shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h4 className="font-display font-800 text-lg sm:text-xl text-[#174D3A] uppercase leading-tight">
                      {pillar.title}
                    </h4>
                    <p className="font-display font-700 text-sm text-[#174D3A]/75 uppercase mt-1.5 tracking-wide">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <p className="lg:col-span-7 font-body text-base md:text-[17px] text-[#174D3A]/85 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function GicArmSection() {
  return (
    <div className="py-16 md:py-20 bg-[#174D3A]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12">
          <div className="lg:col-span-12 lg:order-1">
            <span className="block font-display font-700 text-sm tracking-widest uppercase text-[#A8C77D] mb-2">
              ELEVATE
            </span>
            <h3 className="section-heading text-[#F5D827] mb-2">GIC</h3>
            <p className="font-display font-700 text-base md:text-lg text-[#A8C77D] uppercase mb-4 leading-snug">
              Growth Impact Conference
            </p>
            <p className="font-body text-base md:text-[17px] text-[#F0F0E4]/85 leading-relaxed mb-6">
              {impactStructure.arms[1].description}
            </p>

            <p className="font-display font-800 text-lg md:text-xl text-[#F5D827] uppercase leading-tight">
              Higher Minds. Bolder Leaders. Brighter Communities.
            </p>
          </div>
        </div>

        {/* GIC Development Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 border-t border-[#F0F0E4]/15">
          <div className="lg:col-span-3">
            <Eyebrow light className="mb-2">
              Three Pillars
            </Eyebrow>
            <h4 className="font-display font-700 text-xl sm:text-2xl text-[#F0F0E4] uppercase leading-tight">
              GIC Development Tracks
            </h4>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {GIC_PILLARS.map((pillar) => (
              <article key={pillar.number}>
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <h5 className="font-display font-700 text-lg text-[#F5D827] uppercase leading-tight">
                    {pillar.title}
                  </h5>
                  <span className="font-display font-800 text-base text-[#F0F0E4]/50">
                    {pillar.number}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function RcgArmSection() {
  return (
    <div className="py-16 md:py-20 bg-[#F0F0E4]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-12">
            <span className="block font-display font-700 text-sm tracking-widest uppercase text-[#174D3A]/75 mb-2">
              PROCLAIMERS
            </span>
            <h3 className="section-heading text-[#174D3A] mb-2">RCG</h3>
            <p className="font-display font-700 text-base md:text-lg text-[#174D3A]/75 uppercase mb-4">
              Revelation Cornerstone Globe
            </p>
            <p className="font-body text-base md:text-[17px] text-[#174D3A]/85 leading-relaxed mb-6">
              {impactStructure.arms[2].description}
            </p>

            {impactStructure.arms[2].focusAreas && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 pt-6 border-t border-[#174D3A]/15">
                {impactStructure.arms[2].focusAreas.map((area, i) => (
                  <li key={area} className="flex items-start gap-3">
                    <span className="font-display font-700 text-sm text-[#174D3A]/60 mt-0.5 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-body text-[15px] sm:text-base font-medium text-[#174D3A]/90 leading-snug">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

function ImpactStructureSection() {
  return (
    <section id="impact" className="scroll-mt-20">
      {/* Section Banner */}
      <div className="py-14 md:py-16 bg-[#A8C77D]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <Eyebrow className="mb-3">Structure C</Eyebrow>
              <h2 className="section-heading text-[#174D3A]">
                {impactStructure.label}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-base md:text-[17px] text-[#174D3A]/90 leading-relaxed">
                {impactStructure.description}
              </p>
            </div>
          </div>
        </Container>
      </div>

      <ReachArmSection />
      <GicArmSection />
      <RcgArmSection />
    </section>
  );
}

function CollectivePurposeSection() {
  return (
    <section className="py-16 md:py-20 bg-[#F5D827]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-3">Shared Horizon</Eyebrow>
            <h2 className="section-heading text-[#174D3A] mb-4">
              Our Collective Purpose.
            </h2>
            <p className="font-body text-base md:text-[17px] text-[#174D3A]/90 leading-relaxed mb-8 max-w-xl">
              Across every arm and every structure, De Future Audacious is
              united by a common commitment to people, purpose and impact.
              Everything we do works towards the same horizon.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg" className="group">
                Connect With DFA
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Link>
          </div>

          <div className="lg:col-span-5 border-t border-[#174D3A]/20">
            {collectivePurposePhrases.map((phrase, idx) => (
              <div
                key={phrase}
                className="py-5 border-b border-[#174D3A]/20 flex items-center justify-between gap-4"
              >
                <p className="font-display font-800 text-xl md:text-2xl text-[#174D3A] uppercase leading-tight">
                  {phrase}
                </p>
                <span className="font-display font-700 text-sm text-[#174D3A]/65">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function OurWorkPage() {
  return (
    <>
      <OurWorkHeroSection />
      <InternalStructureSection />
      <IntermediaryStructureSection />
      <ImpactStructureSection />
      <CollectivePurposeSection />
    </>
  );
}