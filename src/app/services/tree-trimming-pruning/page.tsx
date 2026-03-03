import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import { CTASection } from "../../../components/shared/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tree Trimming and Pruning High Point NC | Healthy, Safe Trees",
  description:
    "Professional tree trimming and pruning in High Point, NC. Improve tree health, safety, and curb appeal with structural pruning, thinning, and clearance cuts.",
};

export default function TreeTrimmingPruningPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Tree Trimming & Pruning"
        title="Tree trimming and pruning in High Point, NC that puts tree health first."
        subtitle="Thoughtful pruning keeps your trees strong, attractive, and safely away from roofs, driveways, and power lines."
      />

      <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          Seeing overgrown limbs near your roof or branches hanging low over the
          driveway? Proper pruning does far more than “cutting back” growth. It
          guides how a tree carries weight, handles wind, and sheds limbs in the
          future. That&apos;s why High Point homeowners searching for{" "}
          <strong>Tree Trimming and Pruning High Point NC</strong> call on
          experienced crews who understand structure, not just saws.
        </p>
        <p>
          High Point Tree Pros takes a health-first approach to trimming and
          pruning. We look at each tree&apos;s species, age, and location before
          recommending the right type of pruning—whether that&apos;s crown
          cleaning, thinning, reduction, or clearance pruning around roofs,
          driveways, and sidewalks. Our goal is to reduce risk and improve
          appearance without stressing the tree.
        </p>
        <p>
          Incorrect pruning can lead to decay, weak branch unions, and heavy
          sucker growth that actually makes the tree more dangerous over time.
          Our team avoids harmful “topping” and flush cuts in favor of proven
          techniques that respect the tree&apos;s natural growth patterns.
        </p>
      </div>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Types of pruning we offer in High Point, NC
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm text-emerald-900/90 sm:text-base">
            <li>
              <strong>Crown cleaning</strong> – Removal of dead, diseased, and
              crossing branches to reduce failure risk and improve appearance.
            </li>
            <li>
              <strong>Crown thinning</strong> – Selectively removing small
              interior branches to allow more light and wind through the canopy.
            </li>
            <li>
              <strong>Crown reduction</strong> – Carefully shortening the top or
              sides of a tree using proper reduction cuts when full height isn&apos;t
              safe or practical.
            </li>
            <li>
              <strong>Clearance pruning</strong> – Creating safe clearance from
              roofs, chimneys, gutters, driveways, and neighboring properties.
            </li>
            <li>
              <strong>Structural pruning for young trees</strong> – Guiding
              strong branch structure early so trees grow safer and need fewer
              corrections later.
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-emerald-900/95 p-5 text-emerald-50 shadow-lg shadow-emerald-400/40">
          <h2 className="text-lg font-semibold">
            Benefits of professional tree trimming in High Point, NC
          </h2>
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-base">
            <li>
              Reduces the chance of limb failure during High Point&apos;s summer
              storms and winter ice.
            </li>
            <li>
              Increases sunlight for grass and gardens while still preserving
              shade where you want it.
            </li>
            <li>
              Keeps branches away from shingles, gutters, and siding to prevent
              damage and pest access.
            </li>
            <li>
              Shapes trees so they frame your home and improve curb appeal
              instead of overwhelming it.
            </li>
            <li>
              Extends the life of valuable shade and ornamental trees on your
              High Point property.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Service Area"
          title="Tree trimming and pruning across High Point and the Triad."
        />
        <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          Our trimming crews work every week in neighborhoods across High Point,
          Greensboro, Jamestown, Archdale, and Thomasville. Whether you need a
          single maple shaped over the driveway or a full pruning plan for your
          entire property, we&apos;ll recommend the right schedule and approach.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
          Many of our clients combine trimming with{" "}
          <Link href="/services/tree-removal" className="text-emerald-700 underline">
            selective tree removal
          </Link>{" "}
          and{" "}
          <Link href="/services/stump-grinding" className="text-emerald-700 underline">
            stump grinding
          </Link>{" "}
          to open up their yards, improve sunlight, and reduce long-term
          maintenance.
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Trimming & Pruning FAQ"
          title="Questions about tree trimming in High Point, NC."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              How often should I have my trees trimmed?
            </summary>
            <p className="mt-2">
              Most mature shade trees in High Point, NC benefit from pruning
              every 3–5 years, while younger, fast-growing trees may need more
              frequent structural checks. We&apos;ll recommend a schedule based
              on species, age, and location.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              Is it okay to top my trees to reduce height?
            </summary>
            <p className="mt-2">
              We do not top trees. Topping creates severe stress, decay, and
              weak regrowth that is more likely to fail. Instead, we use
              reduction and structural pruning techniques that maintain tree
              health while addressing clearance and size concerns.
            </p>
          </details>
          <details className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              When is the best time of year to prune?
            </summary>
            <p className="mt-2">
              Many trees can be pruned year-round, but dormant-season pruning in
              late fall or winter is often ideal for structure and visibility of
              branch unions. Some flowering trees are better pruned right after
              they bloom. We&apos;ll schedule pruning at the right time for each
              species on your property.
            </p>
          </details>
        </div>
      </section>

      <CTASection title="Ready to schedule tree trimming in High Point, NC?" />
    </div>
  );
}

