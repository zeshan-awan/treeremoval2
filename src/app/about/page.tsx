import type { Metadata } from "next";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "About High Point Tree Pros | Local Tree Service High Point NC",
  description:
    "Learn about High Point Tree Pros, a local, licensed, and insured tree service company providing professional tree care in High Point, NC and nearby areas.",
};

export default function AboutPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="About Us"
        title="A local High Point, NC tree service built on safety, honesty, and hard work."
        subtitle="High Point Tree Pros was founded to give homeowners a reliable, fully insured tree company they can call with confidence."
      />

      <section className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          High Point Tree Pros started with a simple idea: treat every property
          like it&apos;s our own and every customer like a neighbor. Our team
          lives and works right here in the Triad, serving High Point,
          Greensboro, Jamestown, Archdale, and Thomasville with{" "}
          <strong>Tree Service High Point NC</strong> homeowners can count on.
        </p>
        <p>
          Over the years, we&apos;ve invested in modern equipment—bucket trucks,
          stump grinders, and professional saws—while never losing the
          small-company service that our customers appreciate. When you call,
          you speak with a real person who understands trees, not a call center
          states away.
        </p>
        <p>
          Safety is at the center of everything we do. Tree work is hazardous by
          nature, which is why we carry full liability insurance and workers&apos;
          compensation. Our crews follow strict procedures for climbing,
          rigging, and operating equipment so you can feel confident with us on
          your property.
        </p>
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Our mission
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            Our mission is to protect homes, families, and landscapes across the
            Triad by providing professional tree care with clear communication,
            fair pricing, and clean job sites. We believe tree service should
            reduce your stress—not add to it.
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>Show up when we say we will.</li>
            <li>Explain options in plain language.</li>
            <li>Perform work safely and efficiently.</li>
            <li>Leave your property cleaner than we found it.</li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">Why locals trust us</h2>
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-base">
            <li>Local, owner-operated company based in High Point, NC.</li>
            <li>Licensed and insured for your protection.</li>
            <li>
              Experienced crews who specialize in both routine and emergency
              tree work.
            </li>
            <li>
              Respectful team members who communicate and clean up thoroughly.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Safety Standards"
          title="Serious about safety on every job."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          We plan each project with safety in mind from the very beginning.
          Before a single cut is made, we identify drop zones, rigging points,
          and potential hazards. Helmets, eye protection, chainsaw chaps, and
          communication headsets are standard gear—not optional extras. Our
          crews know that the fastest way to finish a job is to do it safely the
          first time.
        </p>
      </section>

      <CTASection title="Looking for a trustworthy tree service in High Point, NC?" />
    </div>
  );
}

