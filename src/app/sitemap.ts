import { MetadataRoute } from 'next';
import { siteDetails } from '@/data/siteDetails';
import { communities } from '@/data/communities';
import { getAll55PlusCommunities } from '@/lib/communities';
import { FEATURED_LISTING } from '@/components/sections/FeaturedListing';
import { sitemapEntryDefaults } from '@/lib/sitemap-dates';

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly',
): MetadataRoute.Sitemap[number] {
  return {
    url: path.startsWith('http') ? path : `${siteDetails.siteUrl}${path === '/' ? '' : path}`,
    priority,
    changeFrequency,
    lastModified: sitemapEntryDefaults().lastModified,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    entry('/', 1.0),
    entry('/luxury-homes', 0.9),
    entry('/55-plus-living', 0.9),
    entry('/new-construction', 0.9),
    entry('/sell-your-home', 0.9),
    entry('/communities', 0.9),
    entry('/investors', 0.8),
    entry('/about', 0.8, 'monthly'),
    entry('/contact', 0.7, 'monthly'),
    entry('/divorce-real-estate', 0.7, 'monthly'),
    entry('/probate-real-estate', 0.7, 'monthly'),
    entry('/privacy', 0.3, 'yearly'),
    entry('/terms', 0.3, 'yearly'),
  ];

  if (FEATURED_LISTING.active) {
    staticPages.push(entry(`/listings/${FEATURED_LISTING.slug}`, 0.85));
  }

  const urlToEntry = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const page of staticPages) {
    urlToEntry.set(page.url, page);
  }

  const addCommunity = (slug: string, priority: number) => {
    const url = `${siteDetails.siteUrl}/communities/${slug}`;
    const existing = urlToEntry.get(url);
    if (!existing || (existing.priority ?? 0) < priority) {
      urlToEntry.set(url, {
        url,
        changeFrequency: 'weekly',
        lastModified: sitemapEntryDefaults().lastModified,
        priority,
      });
    }
  };

  for (const community of communities) {
    let priority = 0.8;
    if (community.category === 'luxury' || community.category === '55plus') {
      priority = 0.85;
    }
    addCommunity(community.slug, priority);
  }

  for (const community of getAll55PlusCommunities()) {
    addCommunity(community.slug, 0.9);
  }

  return Array.from(urlToEntry.values()).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}