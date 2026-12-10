import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getAllBlogPosts } from "@/content/blog-posts";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FX99 Blog – Guides for Android Users in Pakistan",
  description:
    "Read original FX99 guides on Android installation, JazzCash and EasyPaisa wallets, login fixes, updates and related app notes.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="FX99 guides and related notes"
        description="Original articles with distinct search intent — installation safety, wallets, login help, updates and one separate Win804 download guide."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="surface-card overflow-hidden transition hover:border-violet-400/30">
              {post.coverIcon || post.coverImage ? (
                <Link href={`/blog/${post.slug}/`} className="block border-b border-violet-500/10 bg-ink-900 p-6">
                  <Image
                    src={(post.coverIcon || post.coverImage)!.src}
                    alt={(post.coverIcon || post.coverImage)!.alt}
                    width={160}
                    height={160}
                    className="h-20 w-20 rounded-2xl object-contain"
                    unoptimized
                  />
                </Link>
              ) : null}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-300">
                  {post.category} · {post.readingMinutes} min read
                </p>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  <Link href={`/blog/${post.slug}/`} className="hover:text-violet-200 focus-ring rounded">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist-300">{post.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <time dateTime={post.date} className="text-xs text-mist-400">
                    {new Date(post.date).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="text-sm font-semibold text-violet-300 hover:text-violet-200 focus-ring rounded"
                  >
                    Read article →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
