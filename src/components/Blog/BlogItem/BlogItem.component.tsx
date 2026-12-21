import { Link } from 'react-router-dom';
import styles from './BlogItem.module.scss';

type BlogItemProps = {
  title: string;
  description: string;
  image?: string;
  routerLink?: string;
  simpleBlogPost?: boolean;
};

function BlogItem({
  title,
  description,
  image,
  routerLink,
  simpleBlogPost,
}: BlogItemProps) {
  const cardClass = simpleBlogPost ? styles.card : styles.featuredCard;

  return (
    <article className={cardClass}>
      {image && (
        <Link className={styles.imageFrame} to={routerLink ?? '/'}>
          <img src={image} alt={title} loading="lazy" />
        </Link>
      )}
      <div className={styles.content}>
        <h2 className={styles.title}>
          <Link to={routerLink ?? '/'}>{title}</Link>
        </h2>
        <p className={styles.text}>{description}</p>
      </div>
    </article>
  );
}

export default BlogItem;
