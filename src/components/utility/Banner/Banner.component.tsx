import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFile } from '@fortawesome/free-solid-svg-icons';
import styles from './Banner.module.scss';

type BannerProps = {
  title?: string;
  desc?: string;
  buttonText?: string;
  buttonLink?: string;
  buttonDownload?: boolean;
  buttonDownloadText?: string;
  buttonIcon?: boolean;
};

function Banner({
  title,
  desc,
  buttonText,
  buttonLink,
  buttonDownload,
  buttonDownloadText,
  buttonIcon,
}: BannerProps) {
  return (
    <section className={styles.background}>
      <div className={styles.content}>
        <h2>{title}</h2>
        <p>{desc}</p>
        {buttonDownload ? (
          <a
            className={styles.action}
            href={buttonLink}
            target="_blank"
            download={buttonDownloadText}
            rel="noreferrer"
          >
            {buttonIcon ? (
              <FontAwesomeIcon
                icon={faFile}
                className={styles.icon}
              />
            ) : (
              ''
            )}
            {buttonText}
          </a>
        ) : (
          <a
            className={styles.action}
            href={buttonLink}
            target="_blank"
            rel="noreferrer"
          >
            {buttonIcon ? (
              <FontAwesomeIcon
                icon={faFile}
                className={styles.icon}
              />
            ) : (
              ''
            )}
            {buttonText}
          </a>
        )}
      </div>
    </section>
  );
}

export default Banner;
