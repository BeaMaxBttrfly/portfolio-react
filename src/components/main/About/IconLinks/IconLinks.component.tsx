import {
  faGithub,
  faInstagram,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './IconLinks.module.scss';

function IconLinks() {
  return (
    <nav className={styles.container} aria-label="Social links">
      <h3>Links:</h3>
      <ul className={styles.links}>
        <li>
          <a
            className={styles.icon}
            target="_blank"
            rel="noreferrer"
            href="https://github.com/BeaMaxBttrfly"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            className={styles.icon}
            target="_blank"
            rel="noreferrer"
            href="https://www.linkedin.com/in/bee-maxwell-13498316b/"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            className={styles.icon}
            target="_blank"
            rel="noreferrer"
            href="https://www.instagram.com/beebttrfly/"
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default IconLinks;
