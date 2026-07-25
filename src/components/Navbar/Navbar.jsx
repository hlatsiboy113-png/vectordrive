import { FiZap } from 'react-icons/fi';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className="container">
        <nav className={styles.inner}>
          <a href="/" className={styles.brand}>
            <div className={styles.logoRing}>
              <FiZap className={styles.logoIcon} />
            </div>
            <span className={styles.logoText}>VectorDrive</span>
          </a>
          <div className={styles.actions}>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
