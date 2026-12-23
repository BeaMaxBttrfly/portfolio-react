import { readFile } from 'node:fs/promises';
import { fetchPortfolioData } from '../../src/data/portfolioData';
import { renderPage } from '../../build/server/entry-server.mjs';
import { createSsrHandler } from '../../src/server/ssrHandler';

const handler = createSsrHandler({
  loadData: fetchPortfolioData,
  renderPage,
  readTemplate: () =>
    readFile(new URL('../../build/index.html', import.meta.url), 'utf8'),
});

export { createSsrHandler };
export default handler;
