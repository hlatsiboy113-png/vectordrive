import { useState, useCallback } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import styles from './ManufacturerCard.module.css';

export default function ManufacturerCard({ manufacturer, index = 0 }) {
  const { codigo, nome, _imageUrl } = manufacturer;
  const delay = Math.min(index * 0.04, 0.4);

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(_imageUrl);
  const [retried, setRetried] = useState(false);

  // Generate initials (up to 2 chars)
  const initials = (nome || '')
    .split(/[\s\-]+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Deterministic hue from code for unique color per brand
  const hue = ((parseInt(codigo, 10) || 0) * 137) % 360;

  // Show image if we have a URL and it hasn't permanently failed
  const showImage = currentSrc && !imgError;

  const handleError = useCallback(() => {
    // One automatic retry with a different free source (ui-avatars)
    if (!retried && nome) {
      setRetried(true);
      setImgLoaded(false);
      setCurrentSrc(
        `https://ui-avatars.com/api/?name=${encodeURIComponent(nome)}&background=1a1a2e&color=e94560&size=256&bold=true&format=png`
      );
      return;
    }
    // Final fallback → colored initials
    setImgError(true);
  }, [retried, nome]);

  return (
    <article
      className={styles.card}
      style={{
        animationDelay: `${delay}s`,
        '--brand-hue': hue,
      }}
    >
      <div className={styles.glow} />

      {/* Image Section */}
      <div className={styles.imageSection}>
        {showImage ? (
          <>
            {!imgLoaded && <div className={styles.imageSkeleton} />}
            <img
              src={currentSrc}
              alt={`${nome} logo`}
              className={`${styles.image} ${imgLoaded ? styles.imageVisible : ''}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={handleError}
            />
          </>
        ) : (
          <div className={styles.imageFallback}>
            <div
              className={styles.initialsCircle}
              style={{
                background: `linear-gradient(135deg, hsl(${hue}, 70%, 55%), hsl(${hue}, 80%, 40%))`,
              }}
            >
              <span className={styles.initials}>{initials || '?'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <div className={styles.badge}>
            <span className={styles.badgeText}>ID {codigo}</span>
          </div>
        </div>
        <h3 className={styles.name}>{nome}</h3>
        <p className={styles.meta}>Automotive Manufacturer</p>
      </div>

      {/* Action */}
      <div className={styles.action}>
        <FiChevronRight className={styles.arrow} />
      </div>
    </article>
  );
}
