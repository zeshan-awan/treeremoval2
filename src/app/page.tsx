import { SectionTitle } from "../components/shared/SectionTitle";
import { CTASection } from "../components/shared/CTASection";
import { Hero } from "../components/home/Hero";
import Link from "next/link";

const PHONE = "03010522223";
const PHONE_FMT = "(030) 105-22223";

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />

      <section
        aria-label="Emergency tree service callout"
        className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-6"
      >
        <p className="flex items-center gap-2 font-medium">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
            24/7
          </span>
          Emergency tree removal available tonight in High Point, NC.
        </p>
        <a
          href={`tel:${PHONE}`}
          className="mt-3 inline-flex items-center justify-center rounded-full bg-amber-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-amber-50 shadow-sm shadow-amber-900/40 transition hover:bg-black sm:mt-0"
        >
          Call {PHONE_FMT} Now
        </a>
      </section>

      <section className="mt-14 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <SectionTitle
            eyebrow="About High Point Tree Pros"
            title="Local tree experts protecting your home, yard, and peace of mind."
            subtitle="High Point Tree Pros is a local, owner-operated tree service company based right here in High Point, NC. We combine bucket trucks, climbing crews, and careful ground protection to give you clean, safe results at a fair, honest price."
          />
          <div className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
            <p>
              If you are searching for{" "}
              <strong>Tree Service High Point NC</strong>, you are likely
              worried about a leaning tree, overgrown branches, or a yard that
              no longer feels safe. Our crew helps homeowners every day with
              hazardous tree removal, precise trimming and pruning, and fast
              cleanup after storms so your property looks cared for and
              protected again.
            </p>
            <p>
              From tight backyards to large commercial lots, we plan every job
              around your home and landscaping. We use modern rigging and
              lowering techniques, plywood ground protection, and detailed
              cleanup so you can&apos;t tell we were there—except that your
              trees look healthy and your yard feels bigger and brighter.
            </p>
            <p>
              As a local High Point tree company, we understand our region&apos;s
              soils, species, and weather patterns. That means we can spot
              structural defects, decay, and wind-loading issues before they
              lead to a fallen tree, roof damage, or costly insurance claims.
            </p>
          </div>
          <ul className="mt-5 grid gap-3 text-sm text-emerald-900/90 sm:grid-cols-2">
            <li className="rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-emerald-100">
              ✓ Licensed &amp; insured tree service in High Point, NC
            </li>
            <li className="rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-emerald-100">
              ✓ Bucket trucks, climbers, and stump grinders for any size job
            </li>
            <li className="rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-emerald-100">
              ✓ Written, itemized estimates so you know exactly what to expect
            </li>
            <li className="rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-emerald-100">
              ✓ Serving High Point, Greensboro, Jamestown, Archdale, and
              Thomasville
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-lg shadow-emerald-100 ring-1 ring-emerald-100">
          <h2 className="text-base font-semibold text-emerald-950">
            Fast, friendly scheduling
          </h2>
          <p className="text-sm text-emerald-800">
            Call now and speak with a local tree expert, not a call center.
            We&apos;ll ask a few simple questions, look at photos if needed,
            and schedule an on-site visit that fits your calendar.
          </p>
          <dl className="space-y-3 text-sm">
            <div className="flex items-start justify-between">
              <dt className="font-medium text-emerald-900">
                Same-week estimates
              </dt>
              <dd className="text-emerald-700">Often same or next day</dd>
            </div>
            <div className="flex items-start justify-between">
              <dt className="font-medium text-emerald-900">
                Clear communication
              </dt>
              <dd className="text-emerald-700">
                You&apos;ll know when crews are on the way
              </dd>
            </div>
            <div className="flex items-start justify-between">
              <dt className="font-medium text-emerald-900">Respectful crews</dt>
              <dd className="text-emerald-700">
                Friendly, uniformed team that treats your property like our own
              </dd>
            </div>
          </dl>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-emerald-400/60 transition hover:bg-emerald-700"
          >
            Learn more about us
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <SectionTitle
          eyebrow="Tree Services"
          title="Complete tree care and removal services in High Point, NC."
          subtitle="Whether you need a single hazardous tree removed or full property cleanup, we provide start-to-finish solutions."
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/services/emergency-tree-removal",
              title: "Emergency Tree Removal",
              description:
                "24/7 response for fallen or dangerous trees after storms, wind, or decay.",
            },
            {
              href: "/services/tree-removal",
              title: "Tree Removal",
              description:
                "Safe, controlled removal of dead, diseased, or overcrowded trees.",
            },
            {
              href: "/services/tree-trimming-pruning",
              title: "Tree Trimming & Pruning",
              description:
                "Health-focused pruning to improve structure, clearance, and curb appeal.",
            },
            {
              href: "/services/stump-grinding",
              title: "Stump Grinding",
              description:
                "Grind stumps below grade so you can replant, reseed, or landscape.",
            },
            {
              href: "/services/storm-damage-cleaning",
              title: "Storm Damage Cleanup",
              description:
                "Debris removal, broken limbs, and hazardous wood cleaned up quickly.",
            },
            {
              href: "/services/land-lot-clearing",
              title: "Land & Lot Clearing",
              description:
                "Prep new construction sites, backyards, and driveways for your next project.",
            },
          ].map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group flex flex-col justify-between rounded-2xl bg-white p-5 text-sm shadow-md shadow-emerald-100 ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-200"
            >
              <div>
                <h3 className="text-base font-semibold text-emerald-950 group-hover:text-emerald-700">
                  {service.title}
                </h3>
                <p className="mt-2 text-emerald-800/90">{service.description}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-emerald-700">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <SectionTitle
            eyebrow="Why Homeowners Choose Us"
            title="Safe, honest, and detail-focused tree service."
            subtitle="We don&apos;t just cut trees—we protect homes, families, and neighborhoods across the Triad."
          />
          <ul className="space-y-3 text-sm text-emerald-900/90 sm:text-base">
            <li>
              <strong>Safety-first crews</strong> – Every job is planned with
              clear drop zones, spotters, and communication so branches never
              end up where they shouldn&apos;t.
            </li>
            <li>
              <strong>Transparent pricing</strong> – We walk the property with
              you, explain options, and give written estimates before work
              begins.
            </li>
            <li>
              <strong>Local knowledge</strong> – We regularly care for oaks,
              pines, maples, sweetgums, Bradford pears, and more common to High
              Point and Greensboro neighborhoods.
            </li>
            <li>
              <strong>Respect for your yard</strong> – We use mats when needed,
              protect fences and flower beds, and blow and rake debris so your
              place is tidy when we leave.
            </li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
          <SectionTitle
            eyebrow="What Neighbors Are Saying"
            title="High Point homeowners trust our crew."
          />
          <div className="space-y-4 text-sm text-emerald-900/90">
            <figure className="rounded-xl bg-emerald-50 px-4 py-3">
              <blockquote>
                “They removed two huge pines hanging over our roof in High
                Point. The crew was on time, polite, and cleaned up everything.
                Pricing was very fair for the amount of work.”
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold text-emerald-800">
                — Sarah M., High Point, NC
              </figcaption>
            </figure>
            <figure className="rounded-xl bg-emerald-50 px-4 py-3">
              <blockquote>
                “Called for emergency tree removal after a storm. They arrived
                quickly, secured the tree, and prevented further damage. We
                recommend them to all our neighbors.”
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold text-emerald-800">
                — David R., Jamestown, NC
              </figcaption>
            </figure>
          </div>
          <Link
            href="/testimonials"
            className="inline-flex text-xs font-semibold text-emerald-700 underline-offset-2 hover:underline"
          >
            Read more testimonials
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <SectionTitle
          eyebrow="Service Areas"
          title="Proudly serving High Point and the Triad."
          subtitle="Fast response across High Point, Greensboro, Jamestown, Archdale, and Thomasville for both routine and emergency tree work."
          align="center"
        />
        <div className="grid gap-4 text-sm text-emerald-900/90 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <h3 className="font-semibold text-emerald-950">High Point, NC</h3>
            <p className="mt-1 text-emerald-800">
              Full-service tree removal, trimming, and stump grinding across all
              High Point neighborhoods.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <h3 className="font-semibold text-emerald-950">Greensboro, NC</h3>
            <p className="mt-1 text-emerald-800">
              Residential and light commercial tree service throughout
              Greensboro and nearby communities.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
            <h3 className="font-semibold text-emerald-950">
              Jamestown, Archdale &amp; Thomasville
            </h3>
            <p className="mt-1 text-emerald-800">
              Local crews caring for properties throughout the greater Triad
              area.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <SectionTitle
          eyebrow="Tree Service FAQ"
          title="Common questions about tree service in High Point, NC."
          subtitle="If you don&apos;t see your question answered here, give us a call and we&apos;ll be glad to help."
        />
        <div className="space-y-4 text-sm text-emerald-900/90 sm:text-base">
          {[
            {
              q: "How much does tree removal cost in High Point, NC?",
              a: "Pricing depends on tree size, location, and access. Small ornamental trees might be a few hundred dollars, while large, technical removals over homes or power lines can be more. We provide free on-site estimates in High Point and nearby areas so you have a firm price before work begins.",
            },
            {
              q: "Do you offer emergency tree removal after storms?",
              a: "Yes. We provide 24/7 emergency tree removal High Point NC homeowners can rely on. Our crew can secure dangerous trees, remove broken limbs, and clear access so you and your family stay safe.",
            },
            {
              q: "Are you licensed and insured?",
              a: "We carry full liability insurance and workers’ compensation. We are happy to provide proof of coverage upon request so you know your property is protected.",
            },
            {
              q: "Will my yard be damaged by equipment?",
              a: "We plan our work to protect lawns, driveways, and landscaping. When needed, we use ground protection mats and rigging instead of heavy equipment to minimize impact.",
            },
          ].map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-emerald-950">
                {item.q}
              </summary>
              <p className="mt-2 text-sm text-emerald-800">{item.a}</p>
            </details>
          ))}
        </div>
        <Link
          href="/faq"
          className="mt-4 inline-flex text-xs font-semibold text-emerald-700 underline-offset-2 hover:underline"
        >
          View full FAQ
        </Link>
      </section>

      <section id="contact" className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <SectionTitle
            eyebrow="Get Your Free Estimate"
            title="Tell us about your trees."
            subtitle="Share a few details and we’ll follow up quickly with scheduling options for an on-site quote."
          />
          <form className="space-y-4 rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-emerald-900">
                  Name
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-500/40 placeholder:text-emerald-400 focus:border-emerald-400 focus:ring-2"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-emerald-900">
                  Phone
                </label>
                <input
                  type="tel"
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-500/40 placeholder:text-emerald-400 focus:border-emerald-400 focus:ring-2"
                  placeholder="Best number to reach you"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-emerald-900">
                Property Address
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-500/40 placeholder:text-emerald-400 focus:border-emerald-400 focus:ring-2"
                placeholder="High Point, NC"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-emerald-900">
                How can we help?
              </label>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-500/40 placeholder:text-emerald-400 focus:border-emerald-400 focus:ring-2"
                placeholder="Tell us about the trees, access, and any deadlines."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-400/60 transition hover:bg-emerald-700"
            >
              Request My Free Estimate
            </button>
            <p className="text-[11px] text-emerald-600">
              By submitting, you agree to be contacted about your tree service
              request. We never sell your information.
            </p>
          </form>
        </div>
        <div className="space-y-4">
          <SectionTitle
            eyebrow="Visit & Call"
            title="Tree service based in High Point, NC."
          />
          <div className="rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
            <p className="text-sm text-emerald-900">
              We are a local company serving:
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-2 text-sm text-emerald-800">
              <li>High Point, NC</li>
              <li>Greensboro, NC</li>
              <li>Jamestown, NC</li>
              <li>Archdale, NC</li>
              <li>Thomasville, NC</li>
            </ul>
            <div className="mt-4 space-y-1 text-sm text-emerald-900">
              <p>
                <strong>Phone:</strong>{" "}
                <a href={`tel:${PHONE}`} className="text-emerald-700">
                  {PHONE_FMT}
                </a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@highpointtreepros.com" className="text-emerald-700">
                  info@highpointtreepros.com
                </a>
              </p>
              <p>
                <strong>Address:</strong> High Point, NC (mobile crews)
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-emerald-900/10 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
            <iframe
              title="High Point NC Tree Service Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.722148080464!2d-80.010417!3d35.955692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885308f8c2c2e7fb%3A0x6b3f6f4a9d9f1f!2sHigh%20Point%2C%20NC!5e0!3m2!1sen!2sus!4v1700000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

