import BlogItem from './BlogItem/BlogItem.component';
import { Record } from 'pocketbase';
import getFileUrl from '../CaseStudies/apiHooks/getFileUrl';
import styles from './Blog.module.scss';
import useBlog from './apiHooks/useBlog';
import PageMeta from '../../seo/PageMeta';

function Blog() {
  const { data: blog_posts } = useBlog();

  if (!blog_posts) {
    return (
      <div
        className={styles.loading}
        role="status"
        aria-label="Loading blog posts"
      >
        <span aria-hidden="true" />
      </div>
    );
  }

  const metadataData = {
    blogPosts: blog_posts,
    caseStudies: [],
  };

  if (blog_posts.length === 0) {
    return (
      <>
        <PageMeta path="/blog" data={metadataData} />
        <div className={styles.empty} role="status">
          <p>No blog posts available.</p>
        </div>
      </>
    );
  }

  const featuredPost = blog_posts[0];

  return (
    <>
      <PageMeta path="/blog" data={metadataData} />
      <div className={styles.blog}>
        <section className={styles.featured} aria-label="Featured blog post">
          <BlogItem
            title={featuredPost.title}
            description={featuredPost.description}
            image={getFileUrl(featuredPost as Record, featuredPost.coverImg)}
            routerLink={`/blog/${featuredPost.routerId}`}
          />
        </section>
        {blog_posts.length > 1 && (
          <div className={styles.grid}>
            {blog_posts.slice(1).map((post) => (
              <BlogItem
                key={post.id}
                title={post.title}
                description={post.description}
                image={getFileUrl(post as Record, post.coverImg)}
                routerLink={`/blog/${post.routerId}`}
                simpleBlogPost={true}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Blog;
