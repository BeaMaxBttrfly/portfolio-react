import React, { useRef } from 'react';

import About from '../About/About.component';
import Banner from '../../utility/Banner/Banner.component';
import Hero from '../Hero/Hero.component';
import styles from './Home.module.scss';

function Home() {
  const aboutRef = useRef<null | HTMLDivElement>(null);

  const scrollIntoView = () => {
    if (aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.home}>
      <Hero scrollToComponent={scrollIntoView} />
      <div ref={aboutRef} id="about">
        <About />
      </div>
      <Banner
        title={'Get in Touch!'}
        desc={
          'Interested in working with me? Click the button below to reveal my email address. \n I will try to respond ASAP.'
        }
        buttonText={'Reveal Email'}
        buttonLink={'https://mailhide.io/e/QjnIE8J0'}
      />
      <Banner
        title={'Resume'}
        desc={'Check out my experience'}
        buttonText={'Download My Resume'}
        buttonLink={require('../../../assets/docs/bm-resume.pdf')}
        buttonDownload={true}
        buttonDownloadText={'bm-resume.pdf'}
        buttonIcon={true}
      />
    </div>
  );
}

export default Home;
