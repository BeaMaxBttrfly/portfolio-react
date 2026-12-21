import { RenderPageResult } from '../entry-server';

const escapeForScript = (value: string) =>
  value.replace(/[<>&\u2028\u2029]/g, (character) => {
    switch (character) {
      case '<':
        return '\\u003c';
      case '>':
        return '\\u003e';
      case '&':
        return '\\u0026';
      case '\u2028':
        return '\\u2028';
      case '\u2029':
        return '\\u2029';
      default:
        return character;
    }
  });

const insertBeforeClosingTag = (
  html: string,
  tag: 'head' | 'body',
  content: string,
) => {
  const closingTag = `</${tag}>`;
  const index = html.toLowerCase().lastIndexOf(closingTag);

  if (index === -1) {
    throw new Error(`HTML template is missing ${closingTag}`);
  }

  return `${html.slice(0, index)}${content}${html.slice(index)}`;
};

export const buildHtmlResponse = (
  template: string,
  result: RenderPageResult,
): string => {
  const rootPlaceholder = '<div id="root"><!--ssr-body--></div>';
  const plainRootPlaceholder = '<div id="root"></div>';
  const renderedRoot = `<div id="root">${result.bodyHtml}</div>`;
  let html: string;

  if (template.includes(rootPlaceholder)) {
    html = template.replace(rootPlaceholder, renderedRoot);
  } else if (template.includes(plainRootPlaceholder)) {
    html = template.replace(plainRootPlaceholder, renderedRoot);
  } else {
    throw new Error('HTML template is missing the #root placeholder');
  }

  if (result.helmetHtml) {
    html = html
      .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+name=["']description["'][^>]*\/?>/i, '');
  }

  if (html.includes('<!--ssr-head-->')) {
    html = html.replace('<!--ssr-head-->', result.helmetHtml);
  } else if (result.helmetHtml) {
    html = insertBeforeClosingTag(html, 'head', result.helmetHtml);
  }

  const hydrationState = escapeForScript(
    JSON.stringify({
      queryState: result.queryState,
      colourScheme: result.colourScheme,
    }),
  );
  const stateScript = `<script>window.__PORTFOLIO_STATE__=${hydrationState};</script>`;

  if (html.includes('<!--ssr-state-->')) {
    html = html.replace('<!--ssr-state-->', stateScript);
  } else {
    html = insertBeforeClosingTag(html, 'body', stateScript);
  }

  return html;
};
