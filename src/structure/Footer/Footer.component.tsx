import styles from './Footer.module.scss';

function Footer() {
  return (
    <footer className={styles.container}>
      <p className={styles.footer}>
        &#10024; {new Date().getFullYear()} Bee Maxwell.
      </p>
    </footer>
  );
}

export default Footer;
