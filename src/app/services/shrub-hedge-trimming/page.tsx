import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "Shrub and Hedge Trimming High Point NC | Clean, Shaped Hedges",
  description:
    "Professional shrub and hedge trimming in High Point, NC. Clean lines, proper height reductions, and seasonal maintenance for a polished, healthy landscape.",
};

export default function ShrubHedgeTrimmingPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Shrub & Hedge Trimming"
        title="Shrub and hedge trimming in High Point, NC that keeps your landscape sharp."
        subtitle="Neatly trimmed shrubs and hedges frame your home, improve curb appeal, and keep plants healthier over the long term."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          Overgrown shrubs blocking windows and walkways can make even a
          well-maintained home feel cluttered. Professional{" "}
          <strong>Shrub and Hedge Trimming High Point NC</strong> services from
          High Point Tree Pros restore clean lines and balanced shapes so your
          landscaping highlights your home instead of hiding it.
        </p>
        <p>
          We trim boxwoods, hollies, ligustrum, laurels, arborvitae, and other
          common shrubs and hedges found throughout High Point neighborhoods.
          Our crews shape by hand where needed for a tailored look, paying close
          attention to sight lines from the street, driveway, and front door.
        </p>
        <p>
          Proper timing and technique matter. We avoid aggressive cuts during
          extreme heat and understand when flowering shrubs should be trimmed so
          you don&apos;t lose next season&apos;s blooms. Each visit is planned
          around plant health and your preferred style—whether that&apos;s
          tightly manicured or gently natural.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            What&apos;s included with our shrub and hedge trimming service
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>Walkthrough to discuss height, shape, and style preferences.</li>
            <li>
              Power and hand trimming to achieve consistent, even lines and
              shapes.
            </li>
            <li>
              Pruning of dead or crossing branches inside shrubs when accessible.
            </li>
            <li>
              Blowing and raking of clippings from beds, walks, and driveways.
            </li>
            <li>
              Haul-away or on-site placement of debris, depending on your needs.
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            Benefits of regular hedge trimming in High Point, NC
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-base">
            <li>Improved curb appeal and a more welcoming entryway.</li>
            <li>
              Better air flow and light penetration inside shrubs for healthier
              growth.
            </li>
            <li>
              Reduced interference with sidewalks, driveways, and neighbor
              sightlines.
            </li>
            <li>
              Maintains manageable heights so shrubs don&apos;t become
              unworkable.
            </li>
            <li>
              Keeps landscaping in proportion with your home and other plantings.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Maintenance Plans"
          title="Seasonal trimming options for High Point homeowners."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          Many clients in High Point, Greensboro, Jamestown, Archdale, and
          Thomasville choose recurring shrub and hedge trimming—typically one to
          three visits per year depending on species and growth rates. We&apos;ll
          help you choose a schedule that keeps things tidy without overdoing
          it, and can coordinate visits alongside{" "}
          <span className="whitespace-nowrap">
            tree trimming and pruning services
          </span>{" "}
          for a complete property refresh.
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Shrub & Hedge FAQ"
          title="Questions about shrub and hedge trimming in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              How often should hedges be trimmed?
            </summary>
            <p className="mt-2">
              Many formal hedges in High Point, NC look best with two to three
              trims per growing season, while looser, natural shrubs may only
              need one shaping visit a year. We&apos;ll tailor a schedule to
              your property and preferred look.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Can you reduce the height of tall hedges?
            </summary>
            <p className="mt-2">
              Yes, within reason. Large height reductions are best planned over
              multiple seasons to avoid shocking plants. We&apos;ll explain what
              is realistic for your specific shrubs and how to get there.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Do I need to be home during trimming?
            </summary>
            <p className="mt-2">
              As long as we have clear instructions and access, you don&apos;t
              have to be home. Many of our High Point clients provide photos or
              simple notes about desired heights, and we follow up with pictures
              after the work is complete.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Want perfectly trimmed shrubs and hedges in High Point, NC?" />
    </div>
  );
}

