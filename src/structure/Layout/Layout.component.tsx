import { BrowserRouter } from 'react-router-dom';
import Main from '../Main/Main.component';
import Nav from '../Nav/Nav.component';
import Footer from '../Footer/Footer.component';
import styles from './Layout.module.scss';

function Layout() {
  return (
    <BrowserRouter>
      <div className={styles.layout}>
        <Nav />
        <main className={styles.main}>
          <Main />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default Layout;
