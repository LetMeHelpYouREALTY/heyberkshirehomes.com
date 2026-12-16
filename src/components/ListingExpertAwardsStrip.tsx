import Container from '@/components/Container';
import { siteDetails } from '@/data/siteDetails';

/**
 * Visible trust signal for BHHS listing-strategy awards and listing-expert positioning.
 */
export default function ListingExpertAwardsStrip() {
  return (
    <div className="bg-gold-dark text-white py-4 border-y border-white/10">
      <Container>
        <p className="text-center text-sm md:text-base font-medium leading-relaxed">
          <span className="font-bold">{siteDetails.agent.listingExpertTitle}</span>
          {' · '}
          {siteDetails.agent.listingAwards}
          {' · '}
          {siteDetails.agent.networkName} Nevada, California &amp; Arizona luxury homes
        </p>
      </Container>
    </div>
  );
}