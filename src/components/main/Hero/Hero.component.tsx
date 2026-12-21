import { ArrowDownIcon } from '@modulz/radix-icons';
import React from 'react';
import styles from './Hero.module.scss';
import PageMeta from '../../../seo/PageMeta';

type HeroProps = {
  scrollToComponent?: () => void;
};

function Hero(props: HeroProps) {
  return (
    <>
      <PageMeta path="/" data={{ blogPosts: [], caseStudies: [] }} />
      <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles['desktop-pc']} aria-hidden="true">
        <div className={styles['desktop-tower']}>
          <span className={styles['tower-drive']} />
          <span className={styles['tower-power']} />
          <span className={styles['tower-vents']} />
        </div>
        <div className={styles.monitor}>
          <div className={styles['monitor-screen']}>
            <div className={styles['screen-toolbar']}>
              <span className={styles['window-dot']} />
              <span className={styles['window-dot']} />
              <span className={styles['window-dot']} />
              <span className={styles['screen-title']}>bee.dev</span>
            </div>
            <div className={styles['code-lines']}>
              <span className={styles['code-line']} />
              <span className={styles['code-line']} />
              <span className={styles['code-line']} />
              <span className={styles['code-line']} />
              <span className={styles['code-line']} />
            </div>
          </div>
        </div>
        <span className={styles['monitor-stand']} />
        <span className={styles['monitor-base']} />
        <div className={styles.keyboard}>
          <div className={styles['key-row']}>
            <span /><span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <div className={styles['key-row']}>
            <span /><span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <div className={styles['key-row']}>
            <span /><span /><span /><span /><span /><span /><span />
          </div>
        </div>
        <div className={styles.mouse}>
          <span className={styles['mouse-button']} />
        </div>
      </div>
      <div className={styles['hero-container']}>
        <h1 id="hero-title">Hello, I'm Bee.</h1>
        <h2>a software engineer.</h2>
        <div className={styles['icon-box']}>
          <button
            className={styles.icon}
            type="button"
            aria-label="Scroll to About Me"
            onClick={props.scrollToComponent}
          >
            <ArrowDownIcon
              aria-hidden="true"
              style={{ width: 26, height: 26 }}
            />
          </button>
        </div>
      </div>
      </section>
    </>
  );
}

export default Hero;
