import AboutList from './AboutList/AboutList.component';
import { aboutImage } from '../../../assets/imgs';
import IconLinks from './IconLinks/IconLinks.component';
import styles from './About.module.scss';

function About() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.content}>
        <div className={styles.copy}>
          <h2 id="about-title">About Me</h2>
          <p>
            Hello, my name is Bee Maxwell. I am a software engineer with
            experience in UI design, frontend development, and backend
            development. I currently work at Arcadis, where I’ve had the
            opportunity to contribute to projects for Transport Scotland,
            Traffic Scotland, and the National Transport Authority.
            <br />
            <br />
            Throughout my career, I’ve gained experience with a wide range of
            programming languages and frameworks, including:
          </p>
          <AboutList />
          <IconLinks />
        </div>
        <figure className={styles.portrait}>
          <span className={styles['portrait-label']} aria-hidden="true">
            Bee Maxwell
          </span>
          <img src={aboutImage} alt="About me portrait image" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

export default About;
