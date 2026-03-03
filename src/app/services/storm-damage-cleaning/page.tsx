import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Storm Damage Tree Removal High Point NC | Cleanup & Hazard Removal",
  description:
    "Storm damage tree removal in High Point, NC. Fast cleanup of fallen trees, broken limbs, and hazardous debris after storms and high winds.",
};

export default function StormDamageCleaningPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Storm Damage Cleanup"
        title="Storm damage tree removal and cleanup in High Point, NC."
        subtitle="After severe weather, we remove fallen trees, broken limbs, and hazardous debris so your property is safe and usable again."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          High winds, heavy rain, and ice storms can leave your yard covered in
          branches, leaning trees, and scattered debris. When you search for{" "}
          <strong>Storm Damage Tree Removal High Point NC</strong>, you need a
          crew that can sort through the mess quickly, prioritize safety, and
          restore order to your property.
        </p>
        <p>
          High Point Tree Pros provides both emergency response for dangerous
          situations and scheduled cleanup for non-urgent storm damage. Whether
          a single limb has landed on your fence or multiple trees are down
          across your yard, we bring the manpower and equipment to handle it.
        </p>
        <p>
          Our service area includes High Point, Greensboro, Jamestown, Archdale,
          and Thomasville. We understand how intense local storm cells can be in
          the Triad and are ready to mobilize quickly when severe weather hits.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Storm damage services we offer
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>
              Removal of fallen trees from roofs, driveways, fences, and yards.
            </li>
            <li>
              Cutting and removal of large limbs that have split or hung up in
              other trees.
            </li>
            <li>
              Brush and branch cleanup, including hauling, chipping, or stacking
              of wood.
            </li>
            <li>
              Follow-up{" "}
              <Link
                href="/services/tree-trimming-pruning"
                className="text-emerald-700 underline"
              >
                corrective pruning
              </Link>{" "}
              to reduce future storm damage risk.
            </li>
            <li>
              Optional{" "}
              <Link
                href="/services/stump-grinding"
                className="text-emerald-700 underline"
              >
                stump grinding
              </Link>{" "}
              for uprooted or cut trees.
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            Safety-focused storm cleanup process
          </h2>
          <ol className="list-decimal space-y-2 pl-4 text-sm sm:text-base">
            <li>
              <strong>Initial assessment.</strong> We look for downed lines,
              unstable trees, and hidden hazards before moving anything.
            </li>
            <li>
              <strong>Priority removal.</strong> We first clear access to your
              home, vehicles, and driveways, then address the rest of the yard.
            </li>
            <li>
              <strong>Cleanup and sorting.</strong> Logs and brush are processed
              and either hauled away or stacked as you prefer.
            </li>
            <li>
              <strong>Future risk review.</strong> We can recommend proactive
              pruning or removal of other at-risk trees on your property.
            </li>
          </ol>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Insurance & Documentation"
          title="Helping you navigate storm damage claims."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          Many{" "}
          <strong>Storm Damage Tree Removal High Point NC</strong> projects are
          connected to homeowner&apos;s insurance claims. We provide detailed
          invoices and can document damage with photos to support your claim.
          While your policy determines coverage, we&apos;re glad to explain our
          scope of work and answer questions from adjusters if needed.
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Storm Damage FAQ"
          title="Questions about storm damage tree removal in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Should I call my insurance company before you start work?
            </summary>
            <p className="mt-2">
              If a tree has caused damage to a covered structure, contacting
              your insurer early is wise. However, safety comes first—if the
              situation is dangerous, we may need to begin securing the scene
              immediately. We can still provide documentation for your claim.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Do you work at night during storms?
            </summary>
            <p className="mt-2">
              For high-risk emergencies, particularly where access is blocked or
              safety is compromised, we can respond after hours as conditions
              allow. Many cleanup tasks are safer completed during daylight, and
              we&apos;ll advise you on the best approach when you call.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              How quickly can you clean up my yard after a storm?
            </summary>
            <p className="mt-2">
              Response times depend on how widespread the storm damage is
              throughout High Point and the Triad. We prioritize emergencies and
              then move through scheduled cleanups as quickly as possible, often
              within a few days of your call.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Need storm damage tree cleanup in High Point, NC?" />
    </div>
  );
}

