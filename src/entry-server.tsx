import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { matchRoutes } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { DehydratedState, dehydrate } from 'react-query';
import { HelmetServerState } from 'react-helmet-async';
import App from './App.component';
import {
  blogPostsQueryKey,
  caseStudiesQueryKey,
  PortfolioData,
} from './data/portfolioData';
import { createQueryClient } from './queryClient';
import { ColourScheme } from './theme/theme';

export interface RenderPageResult {
  bodyHtml: string;
  helmetHtml: string;
  statusCode: number;
  queryState: DehydratedState;
  colourScheme: ColourScheme;
}

const isKnownRoute = (pathname: string, data: PortfolioData) =>
  matchRoutes(
    [
      { path: '/' },
      { path: '/blog' },
      { path: '/case-studies' },
      ...data.caseStudies.map((study) => ({ path: `/${study.routerId}` })),
      ...data.blogPosts.map((post) => ({
        path: `/blog/${post.routerId}`,
      })),
    ],
    { pathname },
  ) !== null;

const renderHelmet = (
  helmet: HelmetServerState | undefined,
): string => {
  if (!helmet) {
    return '';
  }

  return [
    helmet.title.toString(),
    helmet.base.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.style.toString(),
    helmet.script.toString(),
  ]
    .filter(Boolean)
    .join('\n');
};

export const renderPage = (
  url: string,
  data: PortfolioData,
  colourScheme: ColourScheme,
): RenderPageResult => {
  const queryClient = createQueryClient();
  try {
    queryClient.setQueryData(blogPostsQueryKey, data.blogPosts);
    queryClient.setQueryData(caseStudiesQueryKey, data.caseStudies);

    const helmetContext: { helmet?: HelmetServerState } = {};
    const pathname = new URL(url, 'http://localhost').pathname;
    const bodyHtml = ReactDOMServer.renderToString(
      <StaticRouter location={pathname}>
        <App
          queryClient={queryClient}
          initialColourScheme={colourScheme}
          helmetContext={helmetContext}
        />
      </StaticRouter>,
    );
    const queryState = dehydrate(queryClient);

    return {
      bodyHtml,
      helmetHtml: renderHelmet(helmetContext.helmet),
      statusCode: isKnownRoute(pathname, data) ? 200 : 404,
      queryState,
      colourScheme,
    };
  } finally {
    queryClient.clear();
  }
};
