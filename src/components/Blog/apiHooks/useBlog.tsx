import { Record } from 'pocketbase';
import { useQuery } from 'react-query';
import {
  blogPostsQueryKey,
  fetchBlogPosts,
  Post,
} from '../../../data/portfolioData';

const useBlog = () => {
  return useQuery<Post[] | Record[], Error>(blogPostsQueryKey, fetchBlogPosts, {
    staleTime: Infinity,
  });
};

export default useBlog;
