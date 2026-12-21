import Pocketbase, { Record } from 'pocketbase';

export interface Post {
  id: string;
  title: string;
  description: string;
  coverImg: string;
  markdownText: string;
  created: Date;
  routerId: string;
}

export interface Study {
  studyId: string;
  title: string;
  description: string;
  framework: string;
  language: string;
  about: string;
  studyImg: string;
  created: Date;
  routerId: string;
  hostedLink: string;
  hasChildComponent: boolean;
}

export interface PortfolioData {
  blogPosts: Array<Post | Record>;
  caseStudies: Array<Study | Record>;
}

export const blogPostsQueryKey = ['blog_posts'] as const;
export const caseStudiesQueryKey = ['case_studies'] as const;

const createPocketbaseClient = () =>
  new Pocketbase('https://portfolio-pb.fly.dev');

export const fetchBlogPosts = async (): Promise<Post[] | Record[]> => {
  const client = createPocketbaseClient();
  return await client.records.getFullList('blog_posts', 200, {
    sort: '-created',
  });
};

export const fetchCaseStudies = async (): Promise<Study[] | Record[]> => {
  const client = createPocketbaseClient();
  return await client.records.getFullList('case_studies', 200, {
    sort: '+title',
  });
};

export const fetchPortfolioData = async (): Promise<PortfolioData> => {
  const [blogPosts, caseStudies] = await Promise.all([
    fetchBlogPosts(),
    fetchCaseStudies(),
  ]);

  return { blogPosts, caseStudies };
};
