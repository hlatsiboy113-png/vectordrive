import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi';
import styles from './ErrorMessage.module.css';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.wrapper} role="alert" aria-live="assertive">
      <div className={styles.card}>
        <FiAlertCircle className={styles.icon} />
        <h3 className={styles.title}>Something went wrong</h3>
        <p className={styles.message}>{message}</p>
        {onRetry && (
          <button className={styles.retryButton} onClick={onRetry}>
            <FiRefreshCw className={styles.retryIcon} />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
