import { QueryClient, dehydrate } from 'react-query';
import { describe, expect, it } from 'vitest';
import { buildHtmlResponse } from './html';

describe('server HTML assembly', () => {
  it('preserves Vite assets and safely injects SSR content and state', () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(
      ['unsafe-content'],
      '</script><script>alert(1)</script>',
    );
    const result = {
      bodyHtml: '<main><h1>Server-rendered page</h1></main>',
      helmetHtml:
        '<title>Rendered title</title><meta name="description" content="SSR description" /><link rel="canonical" href="https://www.beemaxwell.co.uk/" />',
      statusCode: 200,
      queryState: dehydrate(queryClient),
      colourScheme: 'dark' as const,
    };
    const template = [
      '<!doctype html>',
      '<html><head><title>Template</title><meta name="description" content="Fallback" /><!--ssr-head-->',
      '<link rel="stylesheet" href="/assets/site.css"></head>',
      '<body><div id="root"><!--ssr-body--></div><!--ssr-state-->',
      '<script type="module" src="/assets/app.js"></script></body></html>',
    ].join('');

    const html = buildHtmlResponse(template, result);

    expect(html).toContain('<title>Rendered title</title>');
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html).toContain('content="SSR description"');
    expect(html).not.toContain('content="Fallback"');
    expect(html).toContain('<link rel="stylesheet" href="/assets/site.css">');
    expect(html).toContain(
      '<script type="module" src="/assets/app.js"></script>',
    );
    expect(html).toContain('<main><h1>Server-rendered page</h1></main>');
    expect(html).toContain('"colourScheme":"dark"');
    expect(html).toContain('\\u003c/script\\u003e');
    expect(html).not.toContain('</script><script>alert(1)</script>');
  });
});
