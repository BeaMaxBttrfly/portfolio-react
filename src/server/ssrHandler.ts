import { getInitialColourScheme } from '../theme/theme';
import type { PortfolioData } from '../data/portfolioData';
import type { RenderPageResult, renderPage } from '../entry-server';
import { buildHtmlResponse } from './html';
import { buildSitemap } from '../seo/sitemap';

type SsrHandlerDependencies = {
  loadData: () => Promise<PortfolioData>;
  renderPage: typeof renderPage;
  readTemplate: () => Promise<string>;
};

const textResponse = (status: number, message: string) =>
  new Response(message, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });

export const createSsrHandler = ({
  loadData,
  renderPage,
  readTemplate,
}: SsrHandlerDependencies) => {
  return async (request: Request): Promise<Response> => {
    let data: PortfolioData;

    try {
      data = await loadData();
    } catch (error) {
      console.error('Unable to load portfolio data for SSR', error);
      return textResponse(503, 'Service Unavailable');
    }

    const url = new URL(request.url);

    if (url.pathname === '/sitemap.xml') {
      return new Response(buildSitemap(data), {
        status: 200,
        headers: { 'content-type': 'application/xml; charset=utf-8' },
      });
    }

    try {
      const colourScheme = getInitialColourScheme(
        request.headers.get('cookie'),
      );
      const result: RenderPageResult = renderPage(
        url.pathname,
        data,
        colourScheme,
      );
      const template = await readTemplate();

      return new Response(buildHtmlResponse(template, result), {
        status: result.statusCode,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    } catch (error) {
      console.error('Unable to render portfolio request', error);
      return textResponse(500, 'Internal Server Error');
    }
  };
};
