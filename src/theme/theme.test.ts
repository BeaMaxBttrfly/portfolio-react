import { act } from 'react-dom/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderPage } from '../entry-server';
import { hydrateApp } from '../index';
import { getInitialColourScheme } from './theme';

const data = {
  blogPosts: [],
  caseStudies: [],
};

describe('colour scheme initialization', () => {
  afterEach(() => {
    window.localStorage.clear();
    document.cookie = 'colour-scheme=; Max-Age=0';
  });

  it('accepts valid cookie values and defaults invalid values to light', () => {
    expect(getInitialColourScheme('colour-scheme=dark')).toBe('dark');
    expect(getInitialColourScheme('colour-scheme=light')).toBe('light');
    expect(getInitialColourScheme('colour-scheme=invalid')).toBe('light');
    expect(getInitialColourScheme(null)).toBe('light');
  });

  it('applies a saved theme after hydrating the initial server markup', () => {
    const result = renderPage('/', data, 'light');
    const container = document.createElement('div');
    container.innerHTML = result.bodyHtml;
    document.body.appendChild(container);
    window.localStorage.setItem('colour-scheme', 'dark');

    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    act(() => {
      hydrateApp(container, result.queryState);
    });

    expect(container.innerHTML).toContain('data-theme="dark"');
    expect(
      consoleError.mock.calls.flat().join(' '),
    ).not.toMatch(/did not match|hydration/i);

    consoleError.mockRestore();
    document.body.removeChild(container);
  });
});
