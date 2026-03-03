import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Land and Lot Clearing High Point NC | Brush, Trees & Stumps",
  description:
    "Land and lot clearing in High Point, NC for new homes, additions, driveways, and commercial sites. Trees, brush, and stumps removed with clean, build-ready results.",
};

export default function LandLotClearingPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Land & Lot Clearing"
        title="Land and lot clearing in High Point, NC for projects of all sizes."
        subtitle="From overgrown backyards to new construction lots, we remove trees, brush, and stumps so you can move forward with confidence."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          Thick brush, volunteer trees, and old stumps can make it hard to see
          what your property is really capable of. Whether you&apos;re
          preparing for a new home, expanding a backyard, or opening space for a
          shop or driveway, professional clearing ensures your land in High
          Point, NC is safe, accessible, and ready for the next step.
        </p>
        <p>
          High Point Tree Pros offers{" "}
          <strong>Land and Lot Clearing High Point NC</strong> services that
          combine tree removal, brush cutting, and stump grinding. We tailor
          each clearing project to your plans—fully clearing an area, leaving
          select shade trees, or simply opening access for surveyors and
          builders.
        </p>
        <p>
          Our crews work with homeowners, small contractors, and real estate
          investors across High Point, Greensboro, Jamestown, Archdale, and
          Thomasville. We coordinate equipment access, protect neighboring
          properties, and leave your lot clean and free of major obstacles.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Land clearing services we provide
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>
              Full tree removal, including felling, bucking, and brush handling.
            </li>
            <li>
              Mechanical brush cutting and small tree removal for heavily
              overgrown areas.
            </li>
            <li>
              <Link
                href="/services/stump-grinding"
                className="text-emerald-700 underline"
              >
                Stump grinding
              </Link>{" "}
              to get roots and stumps below grade for mowing or building.
            </li>
            <li>
              Selective clearing to preserve desired trees while opening up useable
              space.
            </li>
            <li>
              Debris removal or on-site stacking for firewood or chipping.
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            Ideal land and lot clearing projects in High Point, NC
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-base">
            <li>New home construction and additions.</li>
            <li>Driveways, parking pads, and detached garages.</li>
            <li>Backyard expansions, play areas, and patios.</li>
            <li>Small commercial and church properties.</li>
            <li>Real estate listings that need better visibility and access.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Clear Communication"
          title="A simple, step-by-step land clearing process."
        />
        <ol className="list-decimal space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
          <li>
            <strong>Walkthrough & planning.</strong> We meet on-site in High
            Point or nearby, review your survey or plans, and mark what stays
            and what goes.
          </li>
          <li>
            <strong>Transparent quote.</strong> You receive a written estimate
            outlining tree removal, brush clearing, stump grinding, and debris
            handling.
          </li>
          <li>
            <strong>Efficient clearing.</strong> Our crews work methodically,
            coordinating with other contractors when needed.
          </li>
          <li>
            <strong>Clean, usable results.</strong> We leave your lot ready for
            grading, building, or landscaping.
          </li>
        </ol>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Land Clearing FAQ"
          title="Questions about land and lot clearing in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Can you work directly with my builder or contractor?
            </summary>
            <p className="mt-2">
              Yes. We often coordinate with builders in High Point, NC to ensure
              trees are removed and access is opened before grading, utilities,
              or foundation work begins. Clear communication helps your project
              stay on schedule.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Do you handle permits for land clearing?
            </summary>
            <p className="mt-2">
              Local regulations vary depending on property size and zoning. We
              can point you in the right direction for obtaining any required
              approvals and will always follow city and county guidelines during
              work.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              What happens to all the wood and brush?
            </summary>
            <p className="mt-2">
              We can haul debris off-site, chip it, or stack usable logs as
              firewood depending on your preference. All options are explained
              in your written estimate so there are no surprises.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Planning a land or lot clearing project in High Point, NC?" />
    </div>
  );
}

