import { StarIcon } from '@modulz/radix-icons';
import { Link, useLocation } from 'react-router-dom';
import styles from './NotFound.module.scss';
import PageMeta from '../../seo/PageMeta';

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <>
      <PageMeta path={pathname} data={{ blogPosts: [], caseStudies: [] }} />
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
    </>
  );
};

export default NotFound;
