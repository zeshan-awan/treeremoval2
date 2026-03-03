import type { Metadata } from "next";
import { SectionTitle } from "../../../components/shared/SectionTitle";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Storm Prep Checklist for Trees Around Your High Point Home",
  description:
    "Use this simple checklist to prepare trees around your High Point, NC home for storms and reduce the risk of damage.",
};

export default function BlogPost3() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Storm Prep"
        title="Storm prep checklist for trees around your High Point home."
        subtitle="Simple steps you can take before storm season to lower the odds of limb failures and fallen trees."
      />
      <article className="space-y-4 text-sm leading-relaxed text-emerald-900/90 sm:text-base">
        <p>
          While no tree can be completely storm-proof, a little preparation goes
          a long way. Here are a few quick checks you can make in your yard
          before severe weather hits High Point, NC.
        </p>
        <ul className="list-disc space-y-2 pl-4">
          <li>Look for dead limbs over driveways, roofs, and play areas.</li>
          <li>Check for trees leaning more than usual or lifting at the base.</li>
          <li>
            Clear branches that are already resting on gutters or shingles.
          </li>
          <li>
            Trim branches away from service drops where it is safe and legal to
            do so, or call professionals for help.
          </li>
          <li>
            Schedule a{" "}
            <Link
              href="/services/tree-trimming-pruning"
              className="text-emerald-700 underline"
            >
              pruning visit
            </Link>{" "}
            to reduce weight on long, overextended limbs.
          </li>
        </ul>
        <p>
          After major weather events, our{" "}
          <Link
            href="/services/storm-damage-cleaning"
            className="text-emerald-700 underline"
          >
            storm damage tree removal
          </Link>{" "}
          crews help High Point homeowners clean up fallen limbs, broken trees,
          and debris quickly so normal life can resume.
        </p>
      </article>
    </div>
  );
}

