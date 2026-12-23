import { describe, expect, it } from 'vitest';
import { buildSitemap } from './sitemap';

describe('sitemap', () => {
  it('includes index and detail routes with XML-escaped slugs', () => {
    const sitemap = buildSitemap({
      blogPosts: [
        {
          id: 'post-id',
          title: 'A Blog Post',
          description: '',
          coverImg: '',
          markdownText: '',
          created: new Date('2024-01-01'),
          routerId: 'a&post',
        },
      ],
      caseStudies: [
        {
          studyId: 'study-id',
          title: 'A Case Study',
          description: '',
          framework: '',
          language: '',
          about: '',
          studyImg: '',
          created: new Date('2024-01-01'),
          routerId: 'a&study',
          hostedLink: '',
          hasChildComponent: false,
        },
      ],
    });

    expect(sitemap).toContain('<loc>https://www.beemaxwell.co.uk/</loc>');
    expect(sitemap).toContain('<loc>https://www.beemaxwell.co.uk/blog</loc>');
    expect(sitemap).toContain(
      '<loc>https://www.beemaxwell.co.uk/case-studies</loc>',
    );
    expect(sitemap).toContain(
      '<loc>https://www.beemaxwell.co.uk/blog/a&amp;post</loc>',
    );
    expect(sitemap).toContain(
      '<loc>https://www.beemaxwell.co.uk/a&amp;study</loc>',
    );
  });
});
