import { FiChevronDown } from 'react-icons/fi';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.overline}>
            <span className={styles.overlineDot} />
            Automotive Intelligence
          </div>
          <h1 className={styles.title}>
            Discover Every
            <br />
            <span className={styles.highlight}>Manufacturer</span>
          </h1>
          <p className={styles.subtitle}>
            Explore the complete catalog of automotive brands worldwide.
            Precision data. Premium experience.
          </p>
          <div className={styles.scrollCue}>
            <FiChevronDown className={styles.scrollIcon} />
          </div>
        </div>
      </div>
    </section>
  );
}
