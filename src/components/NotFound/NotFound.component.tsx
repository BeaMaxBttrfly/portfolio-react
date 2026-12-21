import { useDocumentTitle } from '@mantine/hooks';
import { StarIcon } from '@modulz/radix-icons';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.scss';

const NotFound = () => {
  useDocumentTitle('Oops ✨ Bee Maxwell');

  return (
    <section className={styles.notFound} aria-labelledby="not-found-title">
      <div className={styles.content}>
        <h1 id="not-found-title">Oops.</h1>
        <p>I can't find that page, sorry about that.</p>
        <Link className={styles.homeLink} to="/">
          <StarIcon aria-hidden="true" />
          <span>Return home</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
