import type { Metadata } from "next";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

export const metadata: Metadata = {
  title: "Tree Service Reviews | High Point Tree Pros Testimonials",
  description:
    "Read testimonials from homeowners who trust High Point Tree Pros for tree service in High Point, NC including removal, trimming, stump grinding, and storm cleanup.",
};

const testimonials = [
  {
    name: "Sarah M.",
    location: "High Point, NC",
    text: "High Point Tree Pros removed two large pines hanging over our roof. The crew protected our landscaping, worked efficiently, and cleaned every bit of debris before they left.",
    service: "Tree Removal & Stump Grinding",
  },
  {
    name: "David R.",
    location: "Jamestown, NC",
    text: "After a storm, a big oak split and blocked our driveway. They arrived quickly, safely removed the tree, and helped us understand what our insurance would cover.",
    service: "Emergency Tree Removal",
  },
  {
    name: "Angela T.",
    location: "Greensboro, NC",
    text: "We had several overgrown trees and shrubs crowding our house. The trimming work opened up sunlight, and the yard looks twice as big now.",
    service: "Tree Trimming & Shrub Pruning",
  },
  {
    name: "Marcus L.",
    location: "Archdale, NC",
    text: "The estimate was clear and fair, and the crew showed up exactly when they said they would. Professional from start to finish.",
    service: "Tree Removal",
  },
  {
    name: "Jennifer K.",
    location: "Thomasville, NC",
    text: "They carefully removed a dying tree next to our fence without any damage. We appreciated the honest advice and never felt pressured.",
    service: "Hazardous Tree Removal",
  },
  {
    name: "Brian S.",
    location: "High Point, NC",
    text: "From the office to the crew, everyone was friendly and easy to work with. We will definitely call them again for future tree work.",
    service: "Ongoing Tree Maintenance",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Testimonials"
        title="What our tree service clients say about us."
        subtitle="These sample testimonials reflect the kind of experience we aim to deliver on every job across High Point and the Triad."
      />

      <section className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="rounded-2xl bg-white p-5 text-sm text-emerald-900/90 shadow-md shadow-emerald-100 ring-1 ring-emerald-100"
            itemScope
            itemType="https://schema.org/Review"
          >
            <p itemProp="reviewBody">“{t.text}”</p>
            <p className="mt-3 text-xs font-semibold text-emerald-800">
              <span itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">{t.name}</span>
              </span>{" "}
              · {t.location}
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              Service: <span itemProp="itemReviewed">{t.service}</span>
            </p>
          </article>
        ))}
      </section>

      <CTASection title="Want to experience this level of tree service in High Point, NC?" />
    </div>
  );
}

