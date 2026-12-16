import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  FEATURED_LISTING,
  FeaturedListingPageBody,
  featuredListingJsonLd,
  FEATURED_LISTING_PATH,
} from "@/components/sections/FeaturedListing";
import MarketingPageSeoTail from "@/components/MarketingPageSeoTail";
import { buildPageMetadata } from "@/lib/page-metadata";

const l = FEATURED_LISTING;
const title = `${l.address}, ${l.city} ${l.zip} | ${l.price} | Pool, No HOA, Owned Solar`;
const description = `${l.beds} bed, ${l.baths} bath, ${l.sqft} sq ft two-story home in ${l.city} ${l.zip} with a private pool, no HOA dues, and owned solar. Listed at ${l.price}. MLS #${l.mlsNumber}.`;

export const metadata: Metadata = {
  ...buildPageMetadata({
    path: FEATURED_LISTING_PATH,
    title,
    description,
  }),
  title: { absolute: title },
  openGraph: {
    title,
    description,
    url: l.canonicalUrl,
    type: "website",
    ...(l.image
      ? {
          images: [
            {
              url: new URL(l.image, l.canonicalUrl).href,
              width: 1600,
              height: 1200,
              alt: l.imageAlt,
            },
          ],
        }
      : {}),
  },
};

export default function FeaturedListingPage() {
  if (!l.active) notFound();
  const jsonLd = JSON.stringify(featuredListingJsonLd(l.canonicalUrl)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <FeaturedListingPageBody phone="(702) 842-1192" phoneHref="tel:+17028421192" siteHost="heyberkshirehomes.com" />
      <MarketingPageSeoTail path={FEATURED_LISTING_PATH} />
    </>
  );
}
