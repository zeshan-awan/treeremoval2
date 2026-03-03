import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "../../components/shared/SectionTitle";

export const metadata: Metadata = {
  title: "Tree Service Blog High Point NC | Tips & Local Advice",
  description:
    "Tree care tips and local advice for homeowners in High Point, NC. Learn about tree safety, pruning, and storm preparation from High Point Tree Pros.",
};

const posts = [
  {
    slug: "signs-a-tree-should-be-removed-high-point-nc",
    title: "7 Signs a Tree Should Be Removed in High Point, NC",
    excerpt:
      "Learn how to spot structural problems, root issues, and other warning signs that a tree on your property may no longer be safe.",
    date: "2026-03-01",
  },
  {
    slug: "how-often-to-trim-trees-in-high-point-nc",
    title: "How Often Should You Trim Trees in High Point, NC?",
    excerpt:
      "A practical guide to pruning schedules for common Triad trees such as oaks, pines, maples, and Bradford pears.",
    date: "2026-02-20",
  },
  {
    slug: "storm-prep-checklist-for-trees-high-point-nc",
    title: "Storm Prep Checklist for Trees Around Your High Point Home",
    excerpt:
      "Simple steps you can take before storm season to reduce the risk of falling limbs and storm damage.",
    date: "2026-02-05",
  },
];

export default function BlogPage() {
  return (
    <div className="pb-20">
      <SectionTitle
        eyebrow="Blog"
        title="Tree care tips for High Point, NC homeowners."
        subtitle="Short, practical articles written for homeowners—not arborists—so you can make confident decisions about your trees."
      />

      <section className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl bg-white p-5 text-sm text-emerald-900/90 shadow-md shadow-emerald-100 ring-1 ring-emerald-100"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-600">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <h2 className="mt-1 text-base font-semibold text-emerald-950">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-emerald-800">{post.excerpt}</p>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-4 text-sm font-semibold text-emerald-700 underline-offset-2 hover:underline"
            >
              Read article
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

