import Image from "next/image";
import Link from "next/link";
import { ReferralButton } from "@/components/ReferralButton";
import type { BlogBlock } from "@/content/blog-posts";

export function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p key={index} className="body-muted text-base leading-relaxed">
              {block.text}
            </p>
          );
        }

        if (block.type === "heading") {
          return (
            <h2 key={index} className="heading-lg !text-2xl pt-2">
              {block.text}
            </h2>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-mist-300 sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "image") {
          const isWideLogo = block.src.includes("header-logo");
          return (
            <figure key={index} className="surface-card overflow-hidden p-3">
              <Image
                src={block.src}
                alt={block.alt}
                width={isWideLogo ? 330 : 964}
                height={isWideLogo ? 100 : 1518}
                className={`h-auto w-full rounded-xl object-contain ${
                  isWideLogo ? "max-w-[280px]" : "mx-auto max-w-sm"
                }`}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 420px"
                unoptimized
              />
              {block.caption ? (
                <figcaption className="px-1 pb-1 pt-3 text-sm text-mist-400">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        if (block.type === "links") {
          return (
            <div key={index} className="surface-card p-5">
              <h3 className="text-base font-semibold text-white">{block.title}</h3>
              <ul className="mt-3 space-y-2">
                {block.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-violet-300 hover:text-violet-200 focus-ring rounded"
                    >
                      {item.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        return (
          <div key={index} className="pt-2">
            <ReferralButton>{block.label}</ReferralButton>
          </div>
        );
      })}
    </div>
  );
}
