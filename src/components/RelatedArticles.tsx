import Link from "next/link";
import { getBlogPost } from "@/content/blog-posts";
import { pageRelatedBlogs } from "@/content/blog-links";

type RelatedArticlesProps = {
  /** Page path key, e.g. "/fx99-download/" */
  pagePath?: string;
  /** Explicit blog slugs; overrides pagePath mapping when provided */
  slugs?: string[];
  title?: string;
  description?: string;
};

export function RelatedArticles({
  pagePath,
  slugs,
  title = "Related blog guides",
  description = "Keep reading with these original articles. Each one targets a different question so the pages stay useful and distinct.",
}: RelatedArticlesProps) {
  const resolved =
    slugs ??
    (pagePath ? pageRelatedBlogs[pagePath] : undefined) ??
    [];

  const posts = resolved
    .map((slug) => getBlogPost(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  if (posts.length === 0) return null;

  return (
    <section className="section-pad border-t border-violet-500/10" aria-labelledby="related-blog-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Internal guides</p>
          <h2 id="related-blog-heading" className="heading-lg mt-3">
            {title}
          </h2>
          <p className="body-muted mt-4">{description}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="surface-card p-5 transition hover:border-violet-400/30">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-300">
                {post.category} · {post.readingMinutes} min
              </p>
              <h3 className="mt-3 text-lg font-semibold text-white">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="hover:text-violet-200 focus-ring rounded"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{post.description}</p>
              <Link
                href={`/blog/${post.slug}/`}
                className="mt-4 inline-flex text-sm font-semibold text-violet-300 hover:text-violet-200 focus-ring rounded"
              >
                Read article →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/blog/" className="btn-secondary">
            Browse all blog posts
          </Link>
        </div>
      </div>
    </section>
  );
}
