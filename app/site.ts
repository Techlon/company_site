import type { Metadata } from "next";

export const SITE_URL = "https://techlon.io";

/** Served from public/ so it keeps a .png extension — and so the right
 *  content type — in the static export. */
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Techlon — software and AI products, end to end",
};

/**
 * Metadata for one page. Next merges metadata shallowly, so anything a page
 * leaves out — canonical, share card — would be inherited from the layout and
 * describe the wrong page. Every page should build its metadata here.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Techlon",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
