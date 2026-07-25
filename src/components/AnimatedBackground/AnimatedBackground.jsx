import styles from './AnimatedBackground.module.css';

export default function AnimatedBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.gradientMesh} />
      <div className={styles.orbital1} />
      <div className={styles.orbital2} />
      <div className={styles.orbital3} />
      <div className={styles.noiseOverlay} />
    </div>
  );
}
