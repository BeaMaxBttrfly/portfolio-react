import { Prism } from '@mantine/prism';
import ReactMarkdown from 'react-markdown';
import styles from './BlogPage.module.scss';
import rehypeRaw from 'rehype-raw';
import { Record } from 'pocketbase';
import { Post } from '../../../data/portfolioData';
import PageMeta from '../../../seo/PageMeta';

type BlogPageProps = {
  image?: string;
  post: Post | Record;
};

function ExternalLink(props: any) {
  return (
    <a href={props.href} target="_blank" rel="noreferrer">
      {props.children}
    </a>
  );
}

function BlogPage({ image, post }: BlogPageProps) {
  const metadataData = {
    blogPosts: [post],
    caseStudies: [],
  };

  return (
    <>
      <PageMeta path={`/blog/${post.routerId}`} data={metadataData} />
      {!post.markdownText ? (
        <div
          className={styles.loading}
          role="status"
          aria-label="Loading article"
        >
          <span aria-hidden="true" />
        </div>
      ) : (
        <article className={styles.page}>
          {image && (
            <img
              className={styles.cover}
              src={image}
              alt={post.title}
              loading="eager"
            />
          )}
          <ReactMarkdown
            rehypePlugins={[rehypeRaw]}
            components={{
              a: ExternalLink,
              code({ node, inline, className, children, ...props }) {
                return !inline ? (
                  <Prism
                    children={String(children).replace(/\n$/, '')}
                    language="jsx"
                    {...props}
                  />
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
            children={post.markdownText}
          />
        </article>
      )}
    </>
  );
}

export default BlogPage;
