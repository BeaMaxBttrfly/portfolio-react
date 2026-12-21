import { describe, expect, it } from 'vitest';
import { getPageMetadata } from './metadata';

const data = {
  blogPosts: [
    {
      id: 'post-id',
      collectionId: 'blog-posts',
      title: 'A Blog Post',
      description: 'A post description',
      coverImg: 'cover.png',
      markdownText: 'Body',
      created: new Date('2024-01-01'),
      routerId: 'a-blog-post',
    },
  ],
  caseStudies: [
    {
      id: 'study-id',
      collectionId: 'case-studies',
      studyId: 'study-id',
      title: 'A Case Study',
      description: 'A study description',
      framework: '',
      language: '',
      about: '',
      studyImg: 'study.png',
      created: new Date('2024-01-01'),
      routerId: 'a-case-study',
      hostedLink: '',
      hasChildComponent: false,
    },
  ],
};

describe('page metadata', () => {
  it('uses canonical URLs and CMS metadata for detail routes', () => {
    const blogMetadata = getPageMetadata('/blog/a-blog-post', data);
    const studyMetadata = getPageMetadata('/a-case-study', data);

    expect(blogMetadata).toMatchObject({
      title: 'A Blog Post ✨ Bee Maxwell',
      description: 'A post description',
      canonicalUrl: 'https://www.beemaxwell.co.uk/blog/a-blog-post',
    });
    expect(blogMetadata.socialImage).toContain('/post-id/cover.png');

    expect(studyMetadata).toMatchObject({
      title: 'A Case Study ✨ Bee Maxwell',
      description: 'A study description',
      canonicalUrl: 'https://www.beemaxwell.co.uk/a-case-study',
    });
    expect(studyMetadata.socialImage).toContain('/study-id/study.png');
  });

  it('uses a default description and omits an empty social image', () => {
    const metadata = getPageMetadata('/blog/no-description', {
      blogPosts: [
        {
          ...data.blogPosts[0],
          description: '',
          coverImg: '',
          routerId: 'no-description',
        },
      ],
      caseStudies: [],
    });

    expect(metadata.description.trim()).not.toBe('');
    expect(metadata.canonicalUrl).toBe(
      'https://www.beemaxwell.co.uk/blog/no-description',
    );
    expect(metadata.socialImage).toBeUndefined();
  });
});
