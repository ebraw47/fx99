import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent } from "@/components/BlogContent";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  getAllBlogPosts,
  getBlogPost,
  getBlogSlugs,
} from "@/content/blog-posts";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const origin = siteConfig.url.replace(/\/$/, "");
  const url = `${origin}/blog/${post.slug}/`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: origin,
    },
    mainEntityOfPage: url,
    inLanguage: "en-PK",
  };

  const relatedFromSlugs = (post.relatedPostSlugs || [])
    .map((slug) => getBlogPost(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const related =
    relatedFromSlugs.length > 0
      ? relatedFromSlugs
      : getAllBlogPosts()
          .filter((item) => item.slug !== post.slug)
          .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.description}
        crumbs={[
          { label: "Blog", href: "/blog/" },
          { label: post.title },
        ]}
        ctaLabel={
          post.slug === "download-win804-android"
            ? "Download Win804"
            : "Download FX99"
        }
      />

      <article className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-mist-400">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-PK", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </div>

            {post.coverImage || post.coverIcon ? (
              <div className="mb-8 flex flex-wrap items-center gap-4">
                {post.coverIcon ? (
                  <div className="surface-card inline-flex p-3">
                    <Image
                      src={post.coverIcon.src}
                      alt={post.coverIcon.alt}
                      width={post.coverIcon.width || 120}
                      height={post.coverIcon.height || 120}
                      className="h-24 w-24 rounded-2xl object-cover"
                      priority
                      unoptimized
                    />
                  </div>
                ) : null}
                {post.coverImage ? (
                  <div className="surface-card inline-flex max-w-full p-3 sm:p-4">
                    <Image
                      src={post.coverImage.src}
                      alt={post.coverImage.alt}
                      width={post.coverImage.width || 330}
                      height={post.coverImage.height || 100}
                      className="h-auto w-full max-w-[280px] object-contain sm:max-w-[330px]"
                      priority
                      unoptimized
                    />
                  </div>
                ) : null}
              </div>
            ) : null}

            <BlogContent blocks={post.blocks} />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {post.relatedHrefs?.length ? (
              <div className="surface-card p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-mist-200">
                  Related guides
                </h2>
                <ul className="mt-3 space-y-2">
                  {post.relatedHrefs.map((href) => {
                    const label = href
                      .replace(/^\/|\/$/g, "")
                      .split("/")
                      .filter(Boolean)
                      .pop()
                      ?.replace(/-/g, " ") || href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm capitalize text-violet-300 hover:text-violet-200 focus-ring rounded"
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            <div className="surface-card p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-mist-200">
                More articles
              </h2>
              <ul className="mt-3 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}/`}
                      className="text-sm font-medium text-mist-100 hover:text-white focus-ring rounded"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog/" className="mt-4 inline-flex text-sm font-semibold text-violet-300">
                All posts →
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
