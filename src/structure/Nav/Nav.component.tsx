import { useState } from 'react';
import { Link } from 'react-router-dom';
import ColourToggle from '../../components/utility/ColourToggle/ColourToggle.component';
import styles from './Nav.module.scss';

function Nav() {
  const [opened, setOpened] = useState(false);
  const navigationClass = opened
    ? `${styles.navigation} ${styles['navigation--open']}`
    : styles.navigation;

  const closeMenu = () => setOpened(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link className={styles.logo} to="/" onClick={closeMenu}>
          Bee Maxwell
        </Link>
        <button
          className={styles.menuButton}
          type="button"
          aria-label={opened ? 'Close navigation' : 'Open navigation'}
          aria-expanded={opened}
          aria-controls="primary-navigation"
          onClick={() => setOpened((isOpen) => !isOpen)}
        >
          <span aria-hidden="true">{opened ? '×' : 'Menu'}</span>
        </button>
        <nav
          id="primary-navigation"
          className={navigationClass}
          aria-label="Primary navigation"
        >
          <Link to="/case-studies" onClick={closeMenu}>
            Case Studies
          </Link>
          <Link to="/blog" onClick={closeMenu}>
            Blog
          </Link>
        </nav>
        <ColourToggle />
      </div>
    </header>
  );
}

export default Nav;
