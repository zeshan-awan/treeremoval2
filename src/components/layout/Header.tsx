import Link from "next/link";
import Image from "next/image";
import { PhoneIcon } from "../icons/PhoneIcon";
import { NavServicesDropdown } from "./NavServicesDropdown";

const PHONE_NUMBER_DISPLAY = "(030) 105-22223";
const PHONE_NUMBER_TEL = "03010522223";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Tree Service High Point NC - Logo"
            width={56}
            height={56}
            className="h-12 w-12 rounded-md bg-emerald-50 p-1 shadow-sm"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide text-emerald-900">
              High Point Tree Pros
            </span>
            <span className="text-xs text-emerald-700">
              Trusted Tree Service in High Point, NC
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-emerald-900 md:flex">
          <Link
            href="/"
            className="transition-colors hover:text-emerald-600"
          >
            Home
          </Link>
          <NavServicesDropdown />
          <Link
            href="/about"
            className="transition-colors hover:text-emerald-600"
          >
            About
          </Link>
          <Link
            href="/blog"
            className="transition-colors hover:text-emerald-600"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-emerald-600"
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE_NUMBER_TEL}`}
            className="hidden items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 text-xs font-medium text-emerald-900 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 sm:flex"
          >
            <PhoneIcon className="h-4 w-4 text-emerald-600" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-300/60 transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Free Estimate</span>
            <span className="sm:hidden">Call</span>
          </button>
        </div>
      </div>
    </header>
  );
}

