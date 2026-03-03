import type { Metadata } from "next";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "Why Choose Us | High Point Tree Pros",
  description:
    "Discover why homeowners choose High Point Tree Pros for tree service in High Point, NC: experience, fair pricing, modern equipment, and 24/7 emergency response.",
};

export default function WhyChooseUsPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Why Choose High Point Tree Pros"
        title="The tree service High Point, NC homeowners call again and again."
        subtitle="Experience, safety, and straightforward pricing make us a trusted choice for tree removal, trimming, and storm cleanup."
      />

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Experienced local crews
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            Our team brings years of hands-on experience working with the trees
            and weather patterns unique to High Point and the Triad. We&apos;ve
            safely removed trees over homes, sheds, pools, and fences in nearly
            every type of neighborhood—from tight city lots to wide open rural
            properties.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Affordable, transparent pricing
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            We provide written, itemized estimates so you see exactly what&apos;s
            included in your{" "}
            <strong>Tree Service High Point NC</strong> project. There are no
            surprise add-on fees on the day of the job—just clear, upfront
            pricing that respects your budget.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            24/7 emergency availability
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            Storms don&apos;t follow business hours, and neither do we. When a
            tree or large limb is on your roof, blocking your driveway, or
            threatening your home, our{" "}
            <strong>Emergency Tree Removal High Point NC</strong> service is
            ready to respond.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-lg font-semibold text-emerald-950">
            Modern equipment & safe techniques
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            We use bucket trucks, compact loaders, stump grinders, and
            professional rigging to handle even the most challenging tree work.
            Our investment in equipment means jobs are completed more safely and
            efficiently, often saving you money compared to labor-only crews.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle
          eyebrow="Customer Experience"
          title="A simple, respectful experience from first call to final cleanup."
        />
        <ul className="space-y-3 text-sm text-emerald-900/90 sm:text-base">
          <li>
            <strong>Clear communication.</strong> We confirm appointment times,
            explain our plan on-site, and keep you updated throughout the job.
          </li>
          <li>
            <strong>Clean work sites.</strong> We rake, blow, and haul debris so
            your property looks neat when we finish.
          </li>
          <li>
            <strong>Respect for neighbors.</strong> We park thoughtfully, manage
            noise as much as possible, and keep access paths clear.
          </li>
        </ul>
      </section>

      <CTASection title="Ready to see why homeowners choose us for tree service in High Point, NC?" />
    </div>
  );
}

