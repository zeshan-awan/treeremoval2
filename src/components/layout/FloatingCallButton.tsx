import { PhoneIcon } from "../icons/PhoneIcon";

const PHONE_NUMBER_TEL = "03010522223";

export function FloatingCallButton() {
  return (
    <a
      href={`tel:${PHONE_NUMBER_TEL}`}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-400/60 transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:hidden"
      aria-label="Call now for tree service in High Point NC"
    >
      <PhoneIcon className="h-4 w-4" />
      <span>Call Now</span>
    </a>
  );
}

