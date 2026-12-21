import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  fetchBlogPosts,
  fetchCaseStudies,
  fetchPortfolioData,
} from './portfolioData';

const { getFullList } = vi.hoisted(() => ({
  getFullList: vi.fn(),
}));

vi.mock('pocketbase', () => ({
  default: class PocketBaseMock {
    records = { getFullList };
  },
}));

describe('portfolio data requests', () => {
  beforeEach(() => {
    getFullList.mockReset();
  });

  it('fetches blog posts in descending created order', async () => {
    const posts = [{ id: 'post-1', title: 'Post' }];
    getFullList.mockResolvedValue(posts);

    await expect(fetchBlogPosts()).resolves.toEqual(posts);
    expect(getFullList).toHaveBeenCalledWith('blog_posts', 200, {
      sort: '-created',
    });
  });

  it('fetches case studies in ascending title order', async () => {
    const studies = [{ id: 'study-1', title: 'Study' }];
    getFullList.mockResolvedValue(studies);

    await expect(fetchCaseStudies()).resolves.toEqual(studies);
    expect(getFullList).toHaveBeenCalledWith('case_studies', 200, {
      sort: '+title',
    });
  });

  it('returns both collections from the shared data request', async () => {
    const posts = [{ id: 'post-1', title: 'Post' }];
    const studies = [{ id: 'study-1', title: 'Study' }];
    getFullList.mockImplementation((collection: string) =>
      Promise.resolve(collection === 'blog_posts' ? posts : studies),
    );

    await expect(fetchPortfolioData()).resolves.toEqual({
      blogPosts: posts,
      caseStudies: studies,
    });
  });
});
