import { afterEach, describe, expect, it, vi } from 'vitest';
import type { RenderPageResult } from '../../src/entry-server';
import type { PortfolioData } from '../../src/data/portfolioData';
import { createSsrHandler } from '../../src/server/ssrHandler';

const data: PortfolioData = {
  blogPosts: [],
  caseStudies: [],
};

const result: RenderPageResult = {
  bodyHtml: '<main>Rendered</main>',
  helmetHtml: '<title>Rendered</title>',
  statusCode: 200,
  queryState: { mutations: [], queries: [] },
  colourScheme: 'light',
};

const readTemplate = vi.fn(
  async () =>
    '<html><head><!--ssr-head--></head><body><div id="root"><!--ssr-body--></div><!--ssr-state--></body></html>',
);
const loadData = vi.fn(async () => data);
const renderPage = vi.fn(() => result);

const createHandler = () =>
  createSsrHandler({
    loadData,
    renderPage,
    readTemplate,
  });

describe('Netlify SSR handler', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('returns server-rendered HTML for a known route', async () => {
    const response = await createHandler()(
      new Request('https://www.beemaxwell.co.uk/', {
        headers: { cookie: 'colour-scheme=dark' },
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/html');
    expect(await response.text()).toContain('<main>Rendered</main>');
    expect(renderPage).toHaveBeenCalledWith('/', data, 'dark');
  });

  it('returns 404 for an unknown route', async () => {
    renderPage.mockReturnValueOnce({ ...result, statusCode: 404 });

    const response = await createHandler()(
      new Request('https://www.beemaxwell.co.uk/missing'),
    );

    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toContain('text/html');
  });

  it('returns 503 when PocketBase data loading fails', async () => {
    loadData.mockRejectedValueOnce(new Error('PocketBase unavailable'));
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const response = await createHandler()(
      new Request('https://www.beemaxwell.co.uk/'),
    );

    expect(response.status).toBe(503);
    expect(await response.text()).toContain('Service Unavailable');
    expect(renderPage).not.toHaveBeenCalled();

    consoleError.mockRestore();
  });

  it('returns 500 when rendering throws', async () => {
    renderPage.mockImplementationOnce(() => {
      throw new Error('render failed');
    });
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const response = await createHandler()(
      new Request('https://www.beemaxwell.co.uk/'),
    );

    expect(response.status).toBe(500);
    expect(await response.text()).toContain('Internal Server Error');

    consoleError.mockRestore();
  });

  it('returns XML for the sitemap route', async () => {
    const response = await createHandler()(
      new Request('https://www.beemaxwell.co.uk/sitemap.xml'),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/xml');
    expect(await response.text()).toContain('<urlset');
    expect(renderPage).not.toHaveBeenCalled();
  });
});
