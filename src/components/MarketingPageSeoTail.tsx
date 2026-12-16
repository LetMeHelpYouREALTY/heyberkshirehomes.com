import InternalLinkStrategySection from '@/components/InternalLinkStrategySection';
import PageAeoGeoBlock from '@/components/PageAeoGeoBlock';
import { leadAnswerForPath } from '@/data/page-aeo';

type Props = {
  path: string;
  leadAnswer?: string;
};

/** Standard SEO/AEO/GEO + internal backlink tail for marketing routes. */
export default function MarketingPageSeoTail({ path, leadAnswer }: Props) {
  return (
    <>
      <InternalLinkStrategySection path={path} />
      <PageAeoGeoBlock leadAnswer={leadAnswer ?? leadAnswerForPath(path)} />
    </>
  );
}