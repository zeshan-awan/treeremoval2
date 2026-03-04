import type { Metadata } from "next";
import Image from "next/image";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "Tree Service Gallery | Before & After in High Point NC",
  description:
    "Browse example before-and-after photos of tree removal, trimming, and land clearing projects completed by High Point Tree Pros in High Point, NC and nearby areas.",
};

const items = [
  {
    label: "Hazardous-oak-removal-near-home",
  },
  {
    label: "Pine-removal-with-stump-grinding",
  },
  {
    label: "Backyard-cleanup-and-trimming",
  },
  {
    label: "Storm-damaged-tree-removal",
  },
  {
    label: "Lot-clearing-for-new-build",
  },
  {
    label: "Shrub-and-hedge-makeover",
  },
];

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Gallery"
        title="Before and after tree service projects in the High Point area."
        subtitle="Real examples of hazardous tree removals, stump grinding, backyard cleanups, storm damage work, land clearing, and shrub makeovers completed for homeowners across High Point, Greensboro, Jamestown, Archdale, and Thomasville."
      />

      <section className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl bg-white p-3 shadow-md shadow-emerald-100 ring-1 ring-emerald-100"
          >
            <div className="grid grid-cols-2 gap-2 text-xs text-emerald-900/80">
              <figure className="relative h-32 w-full overflow-hidden rounded-xl sm:h-36">
                <Image
                  src={`/Before-${item.label}.webp`}
                  alt={`Before ${item.label.replace(/-/g, " ")}`}
                  fill
                  className="object-cover"
                />
                <figcaption className="absolute left-2 top-2 rounded-full bg-emerald-950/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-50">
                  Before
                </figcaption>
              </figure>
              <figure className="relative h-32 w-full overflow-hidden rounded-xl sm:h-36">
                <Image
                  src={`/After-${item.label}.webp`}
                  alt={`After ${item.label.replace(/-/g, " ")}`}
                  fill
                  className="object-cover"
                />
                <figcaption className="absolute left-2 top-2 rounded-full bg-emerald-950/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-50">
                  After
                </figcaption>
              </figure>
            </div>
            <p className="mt-3 text-sm font-semibold text-emerald-950">
              {item.label.replace(/-/g, " ")}
            </p>
            <p className="mt-1 text-xs text-emerald-800">
              High Point Tree Pros · High Point, NC
            </p>
          </article>
        ))}
      </section>

      <CTASection title="Ready to create your own before-and-after transformation in High Point, NC?" />
    </div>
  );
}

