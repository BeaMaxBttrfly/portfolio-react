import { Helmet } from 'react-helmet-async';
import { PortfolioData } from '../data/portfolioData';
import { getPageMetadata } from './metadata';

type PageMetaProps = {
  path: string;
  data: PortfolioData;
};

function PageMeta({ path, data }: PageMetaProps) {
  const metadata = getPageMetadata(path, data);

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <link rel="canonical" href={metadata.canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:url" content={metadata.canonicalUrl} />
      {metadata.socialImage && (
        <meta property="og:image" content={metadata.socialImage} />
      )}
      <meta
        name="twitter:card"
        content={metadata.socialImage ? 'summary_large_image' : 'summary'}
      />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      {metadata.socialImage && (
        <meta name="twitter:image" content={metadata.socialImage} />
      )}
    </Helmet>
  );
}

export default PageMeta;
