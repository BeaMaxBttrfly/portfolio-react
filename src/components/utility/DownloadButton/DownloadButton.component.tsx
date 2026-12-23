import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFile } from '@fortawesome/free-solid-svg-icons';
import styles from './DownloadButton.module.scss';

type DownloadButtonProps = {
  buttonText?: string;
  buttonLink?: string;
  buttonDownloadText?: string;
  buttonIcon?: boolean;
};

function DownloadButton({
  buttonText,
  buttonLink,
  buttonDownloadText,
  buttonIcon,
}: DownloadButtonProps) {
  return (
    <a
      className={styles.button}
      href={buttonLink}
      rel="noreferrer"
      download={buttonDownloadText}
    >
      {buttonIcon && <FontAwesomeIcon icon={faFile} />}
      {buttonText}
    </a>
  );
}

export default DownloadButton;
