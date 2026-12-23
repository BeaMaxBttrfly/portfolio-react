import CallToAction from '../CallToAction/CallToAction.component';
import styles from './StudyInfo.module.scss';
import { useDocumentTitle } from '@mantine/hooks';

type CaseStudyJson = {
  title: string;
  description: string;
  framework: string;
  language: string;
  about: string;
};

type StudyInfoProps = {
  hostedLink?: string;
  data?: CaseStudyJson;
  image?: string;
  hideButton?: boolean;
  childComp?: React.ReactNode;
};

function StudyInfo({
  hostedLink,
  data,
  image,
  hideButton,
  childComp,
}: StudyInfoProps) {
  useDocumentTitle(`${data?.title} ✨ Bee Maxwell`);

  return (
    <article className={styles.container}>
      <div className={styles.intro}>
        {image && (
          <figure className={styles.imageFrame}>
            <img src={image} alt={`${data?.title} case study image`} />
          </figure>
        )}
        <div className={styles.summary}>
          <CallToAction
            title={data?.title}
            desc={data?.description}
            headingLevel={1}
            externalLink={true}
            buttonLink={hostedLink ?? ''}
            buttonText={'Visit'}
            hideButton={hideButton}
          />
          {childComp && <div className={styles.childAction}>{childComp}</div>}
        </div>
      </div>
      <div className={styles.details}>
        <div className={styles.metadata}>
          <h2>Framework: {data?.framework}</h2>
          <h2>Language: {data?.language}</h2>
        </div>
        <section className={styles.about}>
          <h2>About this Project</h2>
          <p>{data?.about}</p>
        </section>
      </div>
    </article>
  );
}

export default StudyInfo;
