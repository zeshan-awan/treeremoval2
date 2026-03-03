import Image from "next/image";
import Link from "next/link";
import { PhoneIcon } from "../icons/PhoneIcon";

const PHONE_NUMBER_TEL = "03010522223";
const PHONE_NUMBER_DISPLAY = "(030) 105-22223";

const serviceAreas = [
  "High Point, NC",
  "Greensboro, NC",
  "Jamestown, NC",
  "Archdale, NC",
  "Thomasville, NC",
];

const services = [
  { href: "/services/emergency-tree-removal", label: "Emergency Tree Removal" },
  { href: "/services/tree-removal", label: "Tree Removal" },
  { href: "/services/tree-trimming-pruning", label: "Tree Trimming & Pruning" },
  { href: "/services/stump-grinding", label: "Stump Grinding" },
  { href: "/services/storm-damage-cleaning", label: "Storm Damage Tree Removal" },
  { href: "/services/land-lot-clearing", label: "Land & Lot Clearing" },
  { href: "/services/shrub-hedge-trimming", label: "Shrub & Hedge Trimming" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-emerald-100 bg-emerald-950/98 text-emerald-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 lg:flex-row lg:gap-16 lg:px-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Tree Service High Point NC Logo"
              width={56}
              height={56}
              className="h-12 w-12 rounded-md bg-emerald-100 p-1"
            />
            <div>
              <p className="text-sm font-semibold tracking-wide">
                High Point Tree Pros
              </p>
              <p className="text-xs text-emerald-200">
                Professional tree service in High Point, NC and nearby areas.
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm text-emerald-200">
            From safe tree removal to precise trimming and 24/7 emergency storm
            cleanup, our local crew protects your home, family, and property
            with honest pricing and clean job sites every time.
          </p>
          <a
            href={`tel:${PHONE_NUMBER_TEL}`}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-md shadow-emerald-700/40 transition hover:bg-emerald-400"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>Call {PHONE_NUMBER_DISPLAY}</span>
          </a>
        </div>

        <div className="flex flex-1 flex-col gap-8 text-sm sm:flex-row">
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-emerald-300">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-emerald-100">
              <li>
                <Link href="/" className="hover:text-emerald-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-emerald-300">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-emerald-300">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-emerald-300">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-300">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-emerald-300">
              Tree Services
            </h3>
            <ul className="space-y-2 text-sm text-emerald-100">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="hover:text-emerald-300">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-emerald-300">
              Service Areas
            </h3>
            <ul className="space-y-2 text-sm text-emerald-100">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-emerald-800/80 bg-emerald-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-4 text-xs text-emerald-300 sm:flex-row lg:px-6">
          <p>
            © {new Date().getFullYear()} High Point Tree Pros. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Licensed &amp; Insured</span>
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            <span>24/7 Emergency Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

