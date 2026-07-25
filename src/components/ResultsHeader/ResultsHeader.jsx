import { useEffect, useState } from 'react';
import { FiLayers } from 'react-icons/fi';
import styles from './ResultsHeader.module.css';

export default function ResultsHeader({ count, label = 'manufacturers' }) {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (count <= 0) {
      setDisplayCount(0);
      return;
    }

    const duration = 600;
    const steps = 30;
    const increment = count / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrapper}>
        <FiLayers className={styles.icon} />
      </div>
      <div className={styles.content}>
        <span className={styles.count}>{displayCount.toLocaleString()}</span>
        <span className={styles.label}>{label} found</span>
      </div>
      <div className={styles.divider} />
    </div>
  );
}
