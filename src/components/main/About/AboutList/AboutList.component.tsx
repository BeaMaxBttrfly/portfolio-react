import styles from './AboutList.module.scss';

function AboutList() {
  return (
    <div className={styles.skills}>
      <section className={styles.group} aria-labelledby="languages-heading">
        <h3 id="languages-heading">Languages:</h3>
        <ul>
          <li>C#</li>
          <li>Java</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>Python</li>
          <li>PHP</li>
          <li>SQL</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>Lua</li>
          <li>VBA</li>
        </ul>
      </section>
      <section className={styles.group} aria-labelledby="frameworks-heading">
        <h3 id="frameworks-heading">Frameworks:</h3>
        <ul>
          <li>.NET MVC</li>
          <li>.NET Core</li>
          <li>Spring</li>
          <li>Xamarin</li>
          <li>React Native</li>
          <li>Angular</li>
          <li>React</li>
          <li>Electron</li>
          <li>Wireshark</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutList;
