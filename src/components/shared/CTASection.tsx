import Link from "next/link";
import { PhoneIcon } from "../icons/PhoneIcon";

const PHONE = "03010522223";
const PHONE_FMT = "(030) 105-22223";

type Props = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Need fast, safe tree service in High Point, NC?",
  description = "Call now for a free, no-pressure quote. Most estimates can be scheduled the same day in High Point, Greensboro, Jamestown, Archdale, and Thomasville.",
}: Props) {
  return (
    <section className="mt-16 rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 px-6 py-8 text-emerald-50 shadow-xl shadow-emerald-400/40 sm:px-10 sm:py-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="max-w-xl space-y-2">
          <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-50"
          >
            <PhoneIcon className="h-4 w-4 text-emerald-600" />
            <span>Call {PHONE_FMT}</span>
          </a>
          <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-100/80">
            24/7 Emergency Tree Removal · Free Estimates
          </p>
        </div>
      </div>
    </section>
  );
}

