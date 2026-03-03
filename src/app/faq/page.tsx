import type { Metadata } from "next";
import { SectionTitle } from "../../components/shared/SectionTitle";

export const metadata: Metadata = {
  title: "Tree Service FAQ High Point NC | High Point Tree Pros",
  description:
    "Tree service FAQ for High Point, NC. Answers about pricing, scheduling, emergency service, insurance, and more from High Point Tree Pros.",
};

const faqs = [
  {
    q: "Which areas do you service around High Point, NC?",
    a: "We provide tree service in High Point, Greensboro, Jamestown, Archdale, and Thomasville, as well as many nearby communities in the Triad.",
  },
  {
    q: "Are you licensed and insured for tree work?",
    a: "Yes. High Point Tree Pros carries full liability insurance and workers' compensation. We can provide proof of coverage for your records or HOA upon request.",
  },
  {
    q: "How much does tree removal cost in High Point, NC?",
    a: "Pricing is based on tree size, location, access, and cleanup requirements. Small trees may cost a few hundred dollars, while large, technical removals can be more. We provide free written estimates so you know the exact price before work begins.",
  },
  {
    q: "Do you offer emergency tree service after storms?",
    a: "Yes. Our emergency tree removal service is available 24/7 for hazardous situations such as trees on homes, blocking driveways, or threatening power lines.",
  },
  {
    q: "Will heavy equipment damage my yard?",
    a: "We use ground protection mats and careful planning to minimize lawn and landscape impact. When possible, we also use climbing and rigging techniques instead of heavy machinery in sensitive areas.",
  },
  {
    q: "Can you trim trees away from my roof and power lines?",
    a: "We regularly perform clearance pruning around roofs, driveways, and structures. For electric service lines, we may coordinate with the utility provider when necessary and always work with safety first.",
  },
  {
    q: "Do I need to be home during the estimate or the job?",
    a: "It's helpful to be present for the estimate so we can discuss your goals, but we can often perform work without you home as long as we have access and clear instructions.",
  },
  {
    q: "What forms of payment do you accept?",
    a: "We accept common payment methods used in High Point, NC such as cash and major cards. Payment details can be confirmed when you schedule your job.",
  },
  {
    q: "How far in advance should I schedule tree service?",
    a: "Scheduling depends on the season and weather. Many projects are completed within a short time of approval, while peak storm and growing seasons may book further out. We will always communicate realistic timelines during your estimate.",
  },
  {
    q: "Do you haul away all the debris?",
    a: "Yes, most of our jobs include hauling and disposal of brush and logs unless you request otherwise. We can also stack firewood or leave chips in designated areas if you prefer.",
  },
];

export default function FAQPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="FAQ"
        title="Tree service questions from High Point, NC homeowners."
        subtitle="Browse common questions about our services, pricing, and process. If you don't see your question here, give us a call and we'll be glad to help."
      />

      <section className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100"
          >
            <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
              {item.q}
            </summary>
            <p className="mt-2">{item.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

