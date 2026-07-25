import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} aria-label="Loading" role="status">
        <div className={styles.ring} />
      </div>
      <p className={styles.text}>Loading manufacturers...</p>
    </div>
  );
}
