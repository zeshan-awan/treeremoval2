import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "Tree Services High Point NC | Emergency, Removal, Trimming & More",
  description:
    "Full-service tree care in High Point, NC including emergency tree removal, tree trimming, pruning, stump grinding, storm damage cleanup, land and lot clearing, and shrub and hedge trimming.",
};

const services = [
  {
    href: "/services/emergency-tree-removal",
    title: "Emergency Tree Removal High Point NC",
    description:
      "24/7 response for fallen or dangerous trees threatening homes, driveways, or power lines after storms or high wind.",
  },
  {
    href: "/services/tree-removal",
    title: "Tree Removal High Point NC",
    description:
      "Safe removal of dead, diseased, or unwanted trees using bucket trucks, climbers, and advanced rigging.",
  },
  {
    href: "/services/tree-trimming-pruning",
    title: "Tree Trimming & Pruning High Point NC",
    description:
      "Corrective and preventative pruning to improve structure, sunlight, and clearance around roofs and driveways.",
  },
  {
    href: "/services/stump-grinding",
    title: "Stump Grinding High Point NC",
    description:
      "Mechanical grinding of tree stumps below grade so you can safely mow, replant, or landscape the area.",
  },
  {
    href: "/services/storm-damage-cleaning",
    title: "Storm Damage Tree Removal High Point NC",
    description:
      "Debris cleanup, broken limb removal, and hazard reduction after severe storms in High Point and the Triad.",
  },
  {
    href: "/services/land-lot-clearing",
    title: "Land and Lot Clearing High Point NC",
    description:
      "Full or selective clearing for new homes, additions, sheds, driveways, and commercial sites.",
  },
  {
    href: "/services/shrub-hedge-trimming",
    title: "Shrub and Hedge Trimming High Point NC",
    description:
      "Detail-focused shaping and height reduction for foundation shrubs, privacy hedges, and ornamental plantings.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Expert Tree Services"
        title="Tree service solutions for every property in High Point, NC."
        subtitle="From single hazardous trees to full-yard transformations, High Point Tree Pros provides safe, efficient, and fully insured services for homeowners and small businesses across the Triad."
      />
      <p className="mb-6 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        When you search for{" "}
        <strong>Tree Service High Point NC</strong>, you need more than a
        chainsaw and a pickup truck. You need a local, experienced tree company
        that understands our clay soils, storm patterns, and neighborhood tree
        species—and that shows up with the right equipment and insurance. Our
        team provides comprehensive tree care, removal, and cleanup services
        tailored to your property, budget, and timeline.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.href}
            className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-200"
          >
            <div>
              <h2 className="text-lg font-semibold text-emerald-950">
                {service.title}
              </h2>
              <p className="mt-2 text-sm text-emerald-800">{service.description}</p>
            </div>
            <Link
              href={service.href}
              className="mt-4 text-sm font-semibold text-emerald-700 underline-offset-2 hover:underline"
            >
              Learn more about {service.title.replace(" High Point NC", "")}
            </Link>
          </article>
        ))}
      </div>

      <CTASection />
    </div>
  );
}

