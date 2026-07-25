import { FiInbox } from 'react-icons/fi';
import styles from './EmptyState.module.css';

export default function EmptyState({ query }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <FiInbox className={styles.icon} />
        <h3 className={styles.title}>No results found</h3>
        <p className={styles.message}>
          We couldn&apos;t find any manufacturers matching <strong>&quot;{query}&quot;</strong>.
          <br />
          Try a different search term.
        </p>
      </div>
    </div>
  );
}
