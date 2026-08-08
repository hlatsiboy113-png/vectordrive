import { useState, useEffect } from 'react';
import { FiKey, FiCheck, FiX, FiShield, FiExternalLink } from 'react-icons/fi';
import GlassPanel from '../GlassPanel/GlassPanel';
import styles from './ApiKeyPanel.module.css';

export default function ApiKeyPanel({ apiKey, provider, onKeyChange, onClear }) {
  const [inputValue, setInputValue] = useState(apiKey);
  const [isVisible, setIsVisible] = useState(false);
  const [saved, setSaved] = useState(false);

  // Keep input in sync when key is hydrated from localStorage
  useEffect(() => {
    setInputValue(apiKey || '');
  }, [apiKey]);

  const handleSave = () => {
    onKeyChange(inputValue.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    setInputValue('');
    onClear();
  };

  const isCarVector = provider === 'carvector';

  return (
    <div className={styles.wrapper}>
      <GlassPanel padding="lg" border={true}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <FiShield className={styles.icon} />
          </div>
          <div className={styles.titleGroup}>
            <h3 className={styles.title}>API Configuration</h3>
            <span className={`${styles.badge} ${isCarVector ? styles.badgeActive : styles.badgeDefault}`}>
              {isCarVector ? 'CarVector Premium' : 'FIPE (Free)'}
            </span>
          </div>
        </div>

        <p className={styles.description}>
          Free mode (FIPE) shows brand logos and manufacturer names.
          Enter a CarVector API key to unlock real vehicle photos, detailed specs,
          recalls, and DTC data. Leave empty to stay on the free tier.
        </p>

        <div className={styles.inputGroup}>
          <div className={styles.inputWrapper}>
            <FiKey className={styles.inputIcon} />
            <input
              type={isVisible ? 'text' : 'password'}
              className={styles.input}
              placeholder="cv_..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              aria-label="CarVector API Key"
            />
            <button
              type="button"
              className={styles.toggleVisibility}
              onClick={() => setIsVisible(!isVisible)}
              aria-label={isVisible ? 'Hide API key' : 'Show API key'}
            >
              {isVisible ? <FiX /> : <FiKey />}
            </button>
          </div>

          <div className={styles.actions}>
            <button
              className={`${styles.saveButton} ${saved ? styles.saved : ''}`}
              onClick={handleSave}
              disabled={saved}
            >
              {saved ? (
                <>
                  <FiCheck className={styles.buttonIcon} />
                  Saved
                </>
              ) : (
                <>
                  <FiCheck className={styles.buttonIcon} />
                  Save Key
                </>
              )}
            </button>

            {apiKey && (
              <button className={styles.clearButton} onClick={handleClear}>
                <FiX className={styles.buttonIcon} />
                Reset to Free
              </button>
            )}
          </div>
        </div>

        <div className={styles.footer}>
          <a
            href="https://carvector.io"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Get a CarVector key
            <FiExternalLink className={styles.linkIcon} />
          </a>
          <span className={styles.hint}>
            Keys start with <code>cv_</code> and are never stored server-side.
          </span>
        </div>
      </GlassPanel>
    </div>
  );
}
