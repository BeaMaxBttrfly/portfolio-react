import { Link } from 'react-router-dom';
import styles from './CallToAction.module.scss';

type CallToActionProps = {
  title?: string;
  desc?: string;
  buttonLink: string;
  buttonText?: string;
  externalLink?: boolean;
  hideButton?: boolean;
  headingLevel?: 1 | 2;
};

function CallToAction({
  title,
  desc,
  buttonLink,
  buttonText = 'View More',
  externalLink,
  hideButton = false,
  headingLevel = 2,
}: CallToActionProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';

  return (
    <div className={`${styles.container} callToAction`}>
      <Heading className={styles.header}>{title}</Heading>
      <p className={styles.subtitle}>{desc}</p>
      {!hideButton && (
        externalLink ? (
          <a
            className={styles.button}
            href={buttonLink}
            target="_blank"
            rel="noreferrer"
          >
            {buttonText}
          </a>
        ) : (
          <Link className={styles.button} to={buttonLink}>
            {buttonText}
          </Link>
        )
      )}
    </div>
  );
}

export default CallToAction;
