import { Record } from 'pocketbase';
import { useQuery } from 'react-query';
import {
  caseStudiesQueryKey,
  fetchCaseStudies,
  Study,
} from '../../../data/portfolioData';

const useCaseStudies = () => {
  return useQuery<Study[] | Record[], Error>(
    caseStudiesQueryKey,
    fetchCaseStudies,
    {
      staleTime: Infinity,
    },
  );
};

export default useCaseStudies;
