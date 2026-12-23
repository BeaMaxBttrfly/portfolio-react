import CallToAction from '../CallToAction/CallToAction.component';
import getFileUrl from './apiHooks/getFileUrl';
import styles from './CaseStudies.module.scss';
import useCaseStudies from './apiHooks/useCaseStudies';
import PageMeta from '../../seo/PageMeta';

function CaseStudies() {
  const { data: caseStudies } = useCaseStudies();

  if (!caseStudies) {
    return (
      <div
        className={styles.loading}
        role="status"
        aria-label="Loading case studies"
      >
        <span aria-hidden="true" />
      </div>
    );
  }

  const metadataData = {
    blogPosts: [],
    caseStudies,
  };

  return (
    <>
      <PageMeta path="/case-studies" data={metadataData} />
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>My Case Studies</h1>
        </header>
        <div className={styles.studies}>
          {caseStudies.map((caseStudy, index) => (
            <article
              className={`${styles.study} ${
                index % 2 === 1 ? styles['study--reverse'] : ''
              }`}
              key={caseStudy.routerId || `study-${index}`}
            >
              <div className={styles.imageFrame}>
                <img
                  src={getFileUrl(caseStudy, caseStudy.studyImg)}
                  alt={`${caseStudy.studyId} image`}
                  loading="lazy"
                />
              </div>
              <div className={styles.studyContent}>
                <CallToAction
                  title={caseStudy.title}
                  desc={caseStudy.description}
                  buttonLink={`/${caseStudy.routerId}`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

export default CaseStudies;
