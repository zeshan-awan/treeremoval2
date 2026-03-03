import Link from "next/link";

const services = [
  { href: "/services/emergency-tree-removal", label: "Emergency Tree Removal" },
  { href: "/services/tree-removal", label: "Tree Removal" },
  { href: "/services/tree-trimming-pruning", label: "Tree Trimming & Pruning" },
  { href: "/services/stump-grinding", label: "Stump Grinding" },
  { href: "/services/storm-damage-cleaning", label: "Storm Damage Cleanup" },
  { href: "/services/land-lot-clearing", label: "Land & Lot Clearing" },
  { href: "/services/shrub-hedge-trimming", label: "Shrub & Hedge Trimming" },
];

export function NavServicesDropdown() {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 text-sm font-medium text-emerald-900 transition-colors hover:text-emerald-600"
      >
        Services
        <span className="text-xs">▾</span>
      </button>
      <div className="invisible absolute left-0 top-full mt-3 w-64 rounded-xl border border-emerald-100 bg-white p-2 text-sm opacity-0 shadow-lg shadow-emerald-100 transition group-hover:visible group-hover:opacity-100">
        {services.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className="block rounded-lg px-3 py-2 text-sm text-emerald-900 transition hover:bg-emerald-50"
          >
            {service.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

