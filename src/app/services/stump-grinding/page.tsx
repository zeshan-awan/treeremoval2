import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stump Grinding High Point NC | Remove Trip Hazards & Old Stumps",
  description:
    "Stump grinding in High Point, NC. Remove old tree stumps and surface roots so you can safely mow, replant grass, or redesign your landscaping.",
};

export default function StumpGrindingPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Stump Grinding"
        title="Stump grinding in High Point, NC for a smoother, safer yard."
        subtitle="After tree removal, grinding the stump is the final step to reclaiming your lawn and landscaping."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          Leftover stumps can be more than just an eyesore. They create trip
          hazards, make mowing difficult, and often send up new sprouts year
          after year. High Point homeowners searching for{" "}
          <strong>Stump Grinding High Point NC</strong> want stumps gone—for
          good—so they can plant grass, install patios, or simply walk across
          the yard without obstacles.
        </p>
        <p>
          Our stump grinding service uses powerful, compact machines that can
          reach tight backyards and fenced areas. We grind stumps several inches
          below grade, including major surface roots when accessible, so you can
          cover the area with soil or mulch and move on with your project.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            How our stump grinding service works
          </h2>
          <ol className="list-decimal space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>
              <strong>Estimate.</strong> We measure the stump diameter, check
              access, and note any obstacles like fences, walls, or utilities.
            </li>
            <li>
              <strong>Utility awareness.</strong> You or your utility company
              should mark underground lines when needed. We always grind with
              safety in mind.
            </li>
            <li>
              <strong>Grinding.</strong> The machine&apos;s cutting wheel passes
              back and forth, chipping the stump and main roots into mulch.
            </li>
            <li>
              <strong>Backfilling.</strong> We rake the grindings back into the
              hole and leave the area mounded slightly to allow for settling.
            </li>
          </ol>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            Why grind stumps instead of leaving them?
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-base">
            <li>
              Prevents mower damage and trip hazards around play areas and
              walkways.
            </li>
            <li>
              Eliminates unsightly stumps and exposed roots from your yard.
            </li>
            <li>
              Reduces pest habitat for insects that might migrate to your home.
            </li>
            <li>
              Makes space for replanting trees, shrubs, or fresh lawn.
            </li>
            <li>
              Finishes the job after{" "}
              <Link
                href="/services/tree-removal"
                className="text-emerald-100 underline"
              >
                professional tree removal
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Service Area"
          title="Stump grinding across High Point and surrounding communities."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          We provide stump grinding in High Point, Greensboro, Jamestown,
          Archdale, and Thomasville. Whether the stump is from a tree we
          removed, a tree taken down years ago, or a DIY removal, we&apos;ll
          help you make the space usable again.
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Stump Grinding FAQ"
          title="Questions about stump grinding in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              How deep do you grind stumps?
            </summary>
            <p className="mt-2">
              For most residential yards in High Point, NC, we grind stumps 6–8
              inches below grade, which is deep enough for topsoil and new
              grass. If you plan to pour concrete or install a structure, let us
              know so we can discuss deeper grinding options where feasible.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              What happens to the mulch left from grinding?
            </summary>
            <p className="mt-2">
              Stump grindings are a mix of wood chips and soil. Most homeowners
              either leave the mulch to settle and then top with soil, or use
              excess material in beds. For some jobs, we can haul grindings away
              for an additional fee.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Can you grind a stump near my sidewalk, fence, or foundation?
            </summary>
            <p className="mt-2">
              In many cases, yes. Our compact grinders access tight spaces and
              we work carefully around hardscaping. During your estimate, we
              will explain what is realistically possible for each stump on your
              High Point property.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Want those old stumps gone from your High Point yard?" />
    </div>
  );
}

