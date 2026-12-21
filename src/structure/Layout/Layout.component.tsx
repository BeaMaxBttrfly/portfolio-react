import Main from '../Main/Main.component';
import Nav from '../Nav/Nav.component';
import Footer from '../Footer/Footer.component';
import styles from './Layout.module.scss';

function Layout() {
  return (
    <div className={styles.layout}>
      <Nav />
      <main className={styles.main}>
        <Main />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
