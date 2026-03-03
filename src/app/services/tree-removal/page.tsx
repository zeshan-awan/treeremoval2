import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tree Removal High Point NC | Safe & Insured Tree Cutting",
  description:
    "Professional tree removal in High Point, NC. Safe, fully insured removal of dangerous, dead, or unwanted trees with complete cleanup and optional stump grinding.",
};

export default function TreeRemovalPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Professional Tree Removal"
        title="Safe, controlled tree removal in High Point, NC."
        subtitle="From small ornamentals to towering pines, we remove trees safely and efficiently while protecting your home and landscaping."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          Trees add shade, beauty, and value to your property—but when a tree
          becomes diseased, overgrown, or dangerously close to your home, it can
          quickly turn into a liability. High Point homeowners searching for{" "}
          <strong>Tree Removal High Point NC</strong> want a company that
          understands both safety and curb appeal. Our team is trained to remove
          trees in tight spaces, over roofs, and near fences or sheds using
          modern rigging methods, bucket trucks, and careful planning.
        </p>
        <p>
          High Point Tree Pros is fully licensed and insured, carrying both
          liability protection and workers&apos; compensation. We take the time
          to walk your property, explain which trees truly need to come down,
          and offer pruning or cabling alternatives when they make sense. When
          removal is the right choice, we handle everything—from obtaining
          access to tight backyards to hauling away all logs and brush.
        </p>
        <p>
          Our crews regularly remove oaks, pines, maples, sweetgums, and other
          common Triad species throughout High Point, Greensboro, Jamestown,
          Archdale, and Thomasville. Whether a tree is dead and shedding limbs
          or crowding your foundation, we&apos;ll create a plan that fits your
          goals and budget.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Reasons to remove a tree
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>The tree is dead, declining, or dropping large limbs.</li>
            <li>
              Roots are lifting sidewalks, driveways, or threatening your
              foundation or plumbing.
            </li>
            <li>
              The tree leans heavily toward your home, neighbor&apos;s house, or
              power lines.
            </li>
            <li>
              Excessive shade is preventing grass from growing or causing damp,
              mossy areas.
            </li>
            <li>
              Construction or landscaping plans require more space or sunlight.
            </li>
          </ul>
          <p className="text-sm text-emerald-900/90">
            Not every concerning tree must be removed. In some cases, targeted
            pruning, weight reduction, or cabling can extend a tree&apos;s life
            safely. Our arbor-focused approach means we&apos;ll always discuss
            options with you first.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            What to expect with our tree removal service
          </h2>
          <ol className="list-decimal space-y-2 pl-4 text-sm sm:text-base">
            <li>
              <strong>On-site walkthrough.</strong> We inspect the tree, discuss
              your concerns, and confirm access points for equipment.
            </li>
            <li>
              <strong>Written estimate.</strong> You receive a clear, itemized
              quote for tree removal, cleanup, and optional stump grinding.
            </li>
            <li>
              <strong>Scheduled removal.</strong> Our crew arrives on time with
              bucket trucks, climbers, and chippers as needed.
            </li>
            <li>
              <strong>Controlled dismantling.</strong> We lower branches and
              trunk sections using ropes and rigging to protect nearby
              structures.
            </li>
            <li>
              <strong>Thorough cleanup.</strong> Brush, logs, and sawdust are
              removed or neatly stacked per your request.
            </li>
          </ol>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Tree Removal + Stump Grinding"
          title="Finish the job with complete stump removal."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          After tree removal, you can choose to leave the stump cut low or have
          it completely ground out. Most High Point homeowners opt for stump
          grinding so they can mow safely, replant grass, or design new
          landscaping. Our{" "}
          <Link href="/services/stump-grinding" className="text-emerald-700 underline">
            stump grinding service
          </Link>{" "}
          grinds the stump and main roots several inches below grade, leaving
          you with a smooth area that can be backfilled with soil or mulch.
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Tree Removal FAQ"
          title="Questions about tree removal in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Do I need a permit to remove a tree in High Point, NC?
            </summary>
            <p className="mt-2">
              Requirements vary depending on your location, HOA rules, and
              whether the tree is in a protected area. Most residential removals
              on private property do not require permits, but we are familiar
              with local guidelines and can advise you during the estimate.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Can you remove trees close to my house or fence?
            </summary>
            <p className="mt-2">
              Yes. We specialize in tight-access removals in established High
              Point neighborhoods. Using bucket trucks and technical climbing,
              we take trees down in small, controlled pieces and lower them away
              from structures to prevent damage.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              How far out do you schedule tree removal work?
            </summary>
            <p className="mt-2">
              Scheduling depends on season and weather, but most{" "}
              <strong>Tree Removal High Point NC</strong> projects can be
              completed within a short time after approval. We prioritize
              hazardous situations and will always communicate realistic
              timelines during your estimate.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Need professional tree removal in High Point, NC?" />
    </div>
  );
}

