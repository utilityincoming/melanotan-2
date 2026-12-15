import type { FaqItem } from "../content/faq";
import { SITE_NAME, SITE_URL } from "../config";

const home = new URL("/", SITE_URL).href;

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${home}#organization`,
    name: SITE_NAME,
    url: home,
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${home}#website`,
    url: home,
    name: SITE_NAME,
    publisher: { "@id": `${home}#organization` },
  };
}

export function breadcrumbList(items: { name: string; item: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

export function faqPageNode(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer, bullets = [], table }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [answer, ...bullets, ...(table ? [table.headers, ...table.rows].flat() : [])].join(" "),
      },
    })),
  };
}

export type ArticleKind = "Article" | "TechArticle";

export function articleNode(opts: {
  type?: ArticleKind;
  headline: string;
  pageUrl: string;
  image: string;
  dateModified: string;
  citation?: Record<string, unknown>[];
}) {
  const org = { "@id": `${home}#organization` };
  return {
    "@type": opts.type ?? "Article",
    headline: opts.headline,
    mainEntityOfPage: opts.pageUrl,
    image: opts.image,
    dateModified: opts.dateModified,
    author: org,
    publisher: org,
    ...(opts.citation?.length ? { citation: opts.citation } : {}),
  };
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function externalRel(href: string): string | undefined {
  return isExternalHref(href) ? "noopener" : undefined;
}
