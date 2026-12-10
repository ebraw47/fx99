import { assets } from "@/config/assets";
import { allIndexableRoutes, siteConfig } from "@/config/site";
import { getAllBlogPosts } from "@/content/blog-posts";

const origin = () => siteConfig.url.replace(/\/$/, "");

export function absoluteUrl(path: string) {
  if (path === "/") return `${origin()}/`;
  if (path.startsWith("http")) return path;
  return `${origin()}${path.startsWith("/") ? path : `/${path}`}`;
}

export type SitemapPage = {
  loc: string;
  lastmod: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: string;
};

export type SitemapImage = {
  pageUrl: string;
  imageUrl: string;
  title: string;
  caption: string;
};

export function getSitemapPages(now = new Date()): SitemapPage[] {
  const lastmod = now.toISOString();

  const core = allIndexableRoutes.map((path) => ({
    loc: absoluteUrl(path),
    lastmod,
    changefreq: (path === "/" || path === "/blog/" ? "weekly" : "monthly") as SitemapPage["changefreq"],
    priority:
      path === "/"
        ? "1.0"
        : path.startsWith("/fx99-")
          ? "0.8"
          : path === "/blog/"
            ? "0.7"
            : "0.5",
  }));

  const posts = getAllBlogPosts().map((post) => ({
    loc: absoluteUrl(`/blog/${post.slug}/`),
    lastmod: post.updated || post.date,
    changefreq: "monthly" as const,
    priority: post.slug === "download-win804-android" ? "0.55" : "0.65",
  }));

  return [...core, ...posts];
}

export function getSitemapImages(): SitemapImage[] {
  const home = absoluteUrl("/");
  const appPage = absoluteUrl("/fx99-app/");
  const items: SitemapImage[] = [];

  if (assets.headerLogo.ready) {
    items.push({
      pageUrl: home,
      imageUrl: absoluteUrl(assets.headerLogo.src),
      title: "FX99 logo",
      caption: "FX99 wordmark used in the site header",
    });
  }

  if (assets.heroLogo.ready) {
    items.push({
      pageUrl: home,
      imageUrl: absoluteUrl(assets.heroLogo.src),
      title: "FX99 logo",
      caption: "FX99 wordmark used in the homepage hero",
    });
  }

  if (assets.appIcon.ready) {
    items.push({
      pageUrl: home,
      imageUrl: absoluteUrl(assets.appIcon.src),
      title: "FX99.org.pk app icon",
      caption: "FX99 app icon used for brand identification",
    });
    items.push({
      pageUrl: appPage,
      imageUrl: absoluteUrl(assets.appIcon.src),
      title: assets.appIcon.alt,
      caption: "FX99 app icon used for brand identification and favicon source",
    });
  }

  const win804Post = absoluteUrl("/blog/download-win804-android/");
  const win804Images = [
    {
      imageUrl: absoluteUrl("/win804/win804-game.webp"),
      title: "Win804 app icon",
      caption: "Win804 game app icon on the blog download guide",
    },
    {
      imageUrl: absoluteUrl("/win804/win804-game-header-logo.webp"),
      title: "Win804 logo",
      caption: "Win804 logo used in the Win804 blog article",
    },
    {
      imageUrl: absoluteUrl("/win804/win804-game-login.webp"),
      title: "Win804 login screenshot",
      caption: "Win804 Android login screen screenshot",
    },
    {
      imageUrl: absoluteUrl("/win804/win804-game-online-deposit.webp"),
      title: "Win804 deposit screenshot",
      caption: "Win804 online deposit screen screenshot",
    },
  ] as const;

  for (const image of win804Images) {
    items.push({
      pageUrl: win804Post,
      ...image,
    });
  }

  return items;
}

export function getSitemapIndexEntries(now = new Date()) {
  const lastmod = now.toISOString();
  return [
    { loc: absoluteUrl("/index.xml"), lastmod },
    { loc: absoluteUrl("/image-sitemap.xml"), lastmod },
  ];
}

export function xmlEscape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
