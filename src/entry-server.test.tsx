import React from 'react';
import { act } from 'react-dom/test-utils';
import { QueryClient } from 'react-query';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hydrateApp } from './index';
import { renderPage } from './entry-server';

const data = {
  blogPosts: [
    {
      id: 'post-1',
      title: 'Fixture Article',
      description: 'Fixture description',
      coverImg: '',
      markdownText: '# Fixture markdown body',
      created: new Date('2024-01-01'),
      routerId: 'fixture-article',
    },
  ],
  caseStudies: [
    {
      studyId: 'study-1',
      title: 'Fixture Study',
      description: 'Fixture study description',
      framework: '',
      language: '',
      about: '',
      studyImg: '',
      created: new Date('2024-01-01'),
      routerId: 'fixture-study',
      hostedLink: '',
      hasChildComponent: false,
    },
  ],
};

const { fetchBlogPosts, fetchCaseStudies } = vi.hoisted(() => ({
  fetchBlogPosts: vi.fn(),
  fetchCaseStudies: vi.fn(),
}));

vi.mock('./data/portfolioData', async (importOriginal) => {
  const portfolioData =
    await importOriginal<typeof import('./data/portfolioData')>();

  return {
    ...portfolioData,
    fetchBlogPosts,
    fetchCaseStudies,
  };
});

describe('server rendering', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    fetchBlogPosts.mockReset();
    fetchCaseStudies.mockReset();
    window.localStorage.clear();
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('renders the home page and serializes both collections', () => {
    const result = renderPage('/', data, 'light');
    container.innerHTML = result.bodyHtml;

    expect(container.textContent).toContain("Hello, I'm Bee.");
    expect(JSON.stringify(result.queryState)).toContain('Fixture Article');
    expect(JSON.stringify(result.queryState)).toContain('Fixture Study');
  });

  it('renders a blog detail with its title and markdown body', () => {
    const result = renderPage('/blog/fixture-article', data, 'light');

    expect(result.bodyHtml).toContain('Fixture Article');
    expect(result.bodyHtml).toContain('Fixture markdown body');
  });

  it('eagerly loads the blog detail cover image', () => {
    const dataWithCover = {
      ...data,
      blogPosts: [{ ...data.blogPosts[0], coverImg: 'cover.png' }],
    };

    const result = renderPage('/blog/fixture-article', dataWithCover, 'light');

    expect(result.bodyHtml).toContain('loading="eager"');
  });

  it('clears the server query cache after capturing hydration state', () => {
    const clear = vi.spyOn(QueryClient.prototype, 'clear');

    try {
      renderPage('/', data, 'light');
      expect(clear).toHaveBeenCalled();
    } finally {
      clear.mockRestore();
    }
  });

  it('hydrates prefetched collections without fetching them again', () => {
    const result = renderPage('/', data, 'light');
    container.innerHTML = result.bodyHtml;

    act(() => {
      hydrateApp(container, result.queryState);
    });

    expect(container.querySelector('nav')).not.toBeNull();
    expect(fetchBlogPosts).not.toHaveBeenCalled();
    expect(fetchCaseStudies).not.toHaveBeenCalled();
  });
});
