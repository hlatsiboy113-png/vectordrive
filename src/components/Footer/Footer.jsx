import { FiZap } from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer({ imageMode = false }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <div className={styles.logoRing}>
              <FiZap className={styles.logo} />
            </div>
            <div className={styles.brandText}>
              <span className={styles.name}>VectorDrive</span>
              <span className={styles.tagline}>Automotive Intelligence</span>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.meta}>
            <p className={styles.copyright}>
              &copy; {year} VectorDrive. Precision data for the modern era.
            </p>
            {imageMode && (
              <p className={styles.attribution}>
                Vehicle images by <a href="https://imagin.studio" target="_blank" rel="noopener noreferrer">Imagin.studio</a>
                &nbsp;&middot;&nbsp;
                Data by <a href="https://parallelum.com.br" target="_blank" rel="noopener noreferrer">FIPE</a> & <a href="https://vpic.nhtsa.dot.gov" target="_blank" rel="noopener noreferrer">NHTSA</a>
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
