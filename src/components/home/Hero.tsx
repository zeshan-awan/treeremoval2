import Image from "next/image";
import Link from "next/link";
import { PhoneIcon } from "../icons/PhoneIcon";

const PHONE = "03010522223";
const PHONE_FMT = "(030) 105-22223";

export function Hero() {
  return (
    <section className="relative mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 px-6 py-10 text-emerald-50 shadow-2xl shadow-emerald-300/40 sm:mt-6 sm:px-10 sm:py-12 lg:flex lg:items-center lg:gap-10">
      <div className="absolute inset-0 opacity-15">
        <div className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-emerald-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-10 h-80 w-80 rounded-full bg-emerald-300/40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-xl space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-200 ring-1 ring-emerald-500/40">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          24/7 Emergency Tree Removal in High Point, NC
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          #1 Tree Service in High Point, NC
        </h1>
        <p className="text-sm leading-relaxed text-emerald-100/90 sm:text-base">
          High Point Tree Pros is the local, licensed, and insured tree service
          company homeowners trust for safe tree removal, expert pruning, and
          fast storm damage cleanup in High Point, Greensboro, Jamestown,
          Archdale, and Thomasville.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-200"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>Call Now for Free Estimate</span>
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-emerald-950/40 px-5 py-3 text-sm font-semibold text-emerald-50 ring-1 ring-emerald-500/40 transition hover:bg-emerald-900/70"
          >
            Request Online Quote
          </Link>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-xs text-emerald-100/90 sm:text-sm md:grid-cols-4">
          <div>
            <dt className="font-semibold text-emerald-200">Same-Day Service</dt>
            <dd>Emergency tree removal High Point NC</dd>
          </div>
          <div>
            <dt className="font-semibold text-emerald-200">Local & Insured</dt>
            <dd>Protecting High Point homeowners</dd>
          </div>
          <div>
            <dt className="font-semibold text-emerald-200">Clean Job Sites</dt>
            <dd>Brush, logs, and debris hauled</dd>
          </div>
          <div>
            <dt className="font-semibold text-emerald-200">
              Free, Firm Estimates
            </dt>
            <dd>No surprise add-ons</dd>
          </div>
        </dl>
      </div>

      <div className="relative z-10 mt-8 flex flex-1 justify-center lg:mt-0">
        <div className="relative h-60 w-full max-w-xs rounded-3xl bg-emerald-900/60 p-3 ring-1 ring-emerald-500/30 sm:h-72 lg:max-w-sm">
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-emerald-950/70">
            <Image
              src="/logo.png"
              alt="High Point Tree Pros crew shaking hands with homeowner"
              fill
              className="object-contain p-6"
              priority
            />
          </div>
          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 text-xs text-emerald-900 shadow-xl shadow-emerald-700/40">
            <p className="font-semibold">
              Free On-Site Tree Safety Check
            </p>
            <p className="text-[11px] text-emerald-700">
              We&apos;ll walk your yard, point out risks, and give written
              options—no pressure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

