import Link from 'next/link';
import Container from '@/components/Container';
import {
  linkableAssetPitch,
  relatedLinksForPath,
} from '@/data/internal-link-strategy';

type Props = {
  path: string;
  heading?: string;
};

/**
 * Internal link mesh + citeable asset line (supports off-site backlink pitches).
 */
export default function InternalLinkStrategySection({
  path,
  heading = 'Related luxury real estate guides',
}: Props) {
  const links = relatedLinksForPath(path);
  if (links.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="internal-link-strategy-heading"
      className="bg-cream border-t border-black/5 py-10"
    >
      <Container>
        <h2
          id="internal-link-strategy-heading"
          className="text-2xl font-bold font-display text-center mb-2"
        >
          {heading}
        </h2>
        <p className="text-center text-sm text-foreground-accent max-w-2xl mx-auto mb-8">
          Localized navigation for buyers, sellers, and investors across Nevada, California, and
          Arizona.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {links.map((item) => (
            <li key={item.href} className="bg-white rounded-lg p-5 shadow-sm border border-black/5">
              <Link href={item.href} className="text-primary font-semibold hover:underline text-lg">
                {item.anchor}
              </Link>
              <p className="text-sm text-foreground-accent mt-2">{item.blurb}</p>
            </li>
          ))}
        </ul>
        <p className="text-xs text-center text-foreground-accent max-w-3xl mx-auto mt-8 leading-relaxed">
          {linkableAssetPitch}
        </p>
      </Container>
    </section>
  );
}