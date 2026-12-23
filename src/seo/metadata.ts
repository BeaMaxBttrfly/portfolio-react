import { Record } from 'pocketbase';
import getFileUrl from '../components/CaseStudies/apiHooks/getFileUrl';
import { PortfolioData } from '../data/portfolioData';

export interface PageMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  socialImage?: string;
}

export const CANONICAL_ORIGIN = 'https://www.beemaxwell.co.uk';

const defaultDescription =
  "Hi, I'm Bee, a full-stack software engineer. I'd like to showcase some of my work and share some knowledge for developers.";
const blogDescription = 'Read articles and insights from Bee Maxwell.';
const caseStudiesDescription =
  "Explore selected software engineering projects from Bee Maxwell's portfolio.";

export const getCanonicalUrl = (path: string): string => {
  const url = new URL(CANONICAL_ORIGIN);
  const pathname = path.split(/[?#]/, 1)[0] || '/';
  url.pathname = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return url.toString();
};

const getPostImage = (record: Record, fileName: string) =>
  fileName ? getFileUrl(record, fileName) : undefined;

export const getPageMetadata = (
  path: string,
  data: PortfolioData,
): PageMetadata => {
  const pathname =
    new URL(path, CANONICAL_ORIGIN).pathname.replace(/\/+$/, '') || '/';
  const blogPost = data.blogPosts.find(
    (post) => pathname === `/blog/${post.routerId}`,
  );

  if (blogPost) {
    return {
      title: `${blogPost.title} ✨ Bee Maxwell`,
      description: blogPost.description?.trim() || defaultDescription,
      canonicalUrl: getCanonicalUrl(`/blog/${blogPost.routerId}`),
      socialImage: getPostImage(blogPost as Record, blogPost.coverImg),
    };
  }

  const caseStudy = data.caseStudies.find(
    (study) => pathname === `/${study.routerId}`,
  );

  if (caseStudy) {
    return {
      title: `${caseStudy.title} ✨ Bee Maxwell`,
      description: caseStudy.description?.trim() || defaultDescription,
      canonicalUrl: getCanonicalUrl(`/${caseStudy.routerId}`),
      socialImage: getPostImage(caseStudy as Record, caseStudy.studyImg),
    };
  }

  if (pathname === '/blog') {
    return {
      title: 'Blog ✨ Bee Maxwell',
      description: blogDescription,
      canonicalUrl: getCanonicalUrl('/blog'),
    };
  }

  if (pathname === '/case-studies') {
    return {
      title: 'Case Studies ✨ Bee Maxwell',
      description: caseStudiesDescription,
      canonicalUrl: getCanonicalUrl('/case-studies'),
    };
  }

  if (pathname === '/') {
    return {
      title: 'Bee Maxwell',
      description: defaultDescription,
      canonicalUrl: getCanonicalUrl('/'),
    };
  }

  return {
    title: 'Oops ✨ Bee Maxwell',
    description: defaultDescription,
    canonicalUrl: getCanonicalUrl(pathname),
  };
};
