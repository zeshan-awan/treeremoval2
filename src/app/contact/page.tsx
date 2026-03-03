import type { Metadata } from "next";
import { SectionTitle } from "../../components/shared/SectionTitle";
import { CTASection } from "../../components/shared/CTASection";

const PHONE = "03010522223";
const PHONE_FMT = "(030) 105-22223";

export const metadata: Metadata = {
  title: "Contact High Point Tree Pros | Tree Service High Point NC",
  description:
    "Contact High Point Tree Pros for tree service in High Point, NC. Call for emergency tree removal, schedule a free estimate, or ask questions about our services.",
};

export default function ContactPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Contact"
        title="Request a free tree service estimate in High Point, NC."
        subtitle="Share a few details about your trees and we’ll follow up quickly with scheduling options."
      />

      <section className="grid gap-10 md:grid-cols-2">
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
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-500/40 placeholder:text-emerald-400 focus:border-emerald-400 focus:ring-2"
              placeholder="you@example.com"
            />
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
              placeholder="Tell us about the trees, access, and your ideal timeline."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-400/60 transition hover:bg-emerald-700"
          >
            Request My Free Estimate
          </button>
          <p className="text-[11px] text-emerald-600">
            This form is for general inquiries. For urgent{" "}
            <strong>Emergency Tree Removal High Point NC</strong>, please call
            us directly.
          </p>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
            <h2 className="text-base font-semibold text-emerald-950">
              Call, email, or visit
            </h2>
            <div className="mt-3 space-y-2 text-sm text-emerald-900">
              <p>
                <strong>Phone:</strong>{" "}
                <a href={`tel:${PHONE}`} className="text-emerald-700">
                  {PHONE_FMT}
                </a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:info@highpointtreepros.com"
                  className="text-emerald-700"
                >
                  info@highpointtreepros.com
                </a>
              </p>
              <p>
                <strong>Address:</strong> High Point, NC (mobile crews)
              </p>
            </div>
            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Service Areas
              </h3>
              <ul className="mt-2 grid grid-cols-2 gap-1 text-sm text-emerald-900">
                <li>High Point, NC</li>
                <li>Greensboro, NC</li>
                <li>Jamestown, NC</li>
                <li>Archdale, NC</li>
                <li>Thomasville, NC</li>
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-emerald-900/10 shadow-md shadow-emerald-100 ring-1 ring-emerald-100">
            <iframe
              title="High Point NC Tree Service Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.722148080464!2d-80.010417!3d35.955692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x885308f8c2c2e7fb%3A0x6b3f6f4a9d9f1f!2sHigh%20Point%2C%20NC!5e0!3m2!1sen!2sus!4v1700000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
          </div>
        </div>
      </section>

      <CTASection title="Need a trusted tree service in High Point, NC?" />
    </div>
  );
}

