import { useState, useCallback } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import GlassPanel from '../GlassPanel/GlassPanel';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSearch, onClear, loading }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      onSearch(query);
    },
    [query, onSearch]
  );

  const handleClear = useCallback(() => {
    setQuery('');
    onClear();
  }, [onClear]);

  const handleChange = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  return (
    <div className={styles.wrapper}>
      <GlassPanel padding="md" border={true}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={`${styles.inputWrapper} ${isFocused ? styles.focused : ''}`}>
            <FiSearch className={styles.searchIcon} />
            <input
              type="text"
              className={styles.input}
              placeholder="Search manufacturers..."
              value={query}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              aria-label="Search manufacturers"
              disabled={loading}
            />
            {query && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClear}
                aria-label="Clear search"
              >
                <FiX className={styles.clearIcon} />
              </button>
            )}
          </div>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading || !query.trim()}
          >
            {loading ? (
              <span className={styles.loadingDots}>
                <span />
                <span />
                <span />
              </span>
            ) : (
              'Search'
            )}
          </button>
        </form>
      </GlassPanel>
    </div>
  );
}
