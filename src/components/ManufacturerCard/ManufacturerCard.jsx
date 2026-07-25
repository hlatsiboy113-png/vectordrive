import { useState } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import styles from './ManufacturerCard.module.css';

export default function ManufacturerCard({ manufacturer, index = 0 }) {
  const { codigo, nome, _imageUrl } = manufacturer;
  const delay = Math.min(index * 0.04, 0.4);

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Generate initials (up to 2 chars)
  const initials = nome
    .split(/[\s\-]+/)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Deterministic hue from code for unique color per brand
  const hue = ((parseInt(codigo, 10) || 0) * 137) % 360;

  // Show image if URL exists and hasn't errored
  const showImage = _imageUrl && !imgError;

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
              src={_imageUrl}
              alt={nome}
              className={`${styles.image} ${imgLoaded ? styles.imageVisible : ''}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div className={styles.imageFallback}>
            <div 
              className={styles.initialsCircle}
              style={{ background: `linear-gradient(135deg, hsl(${hue}, 70%, 55%), hsl(${hue}, 80%, 40%))` }}
            >
              <span className={styles.initials}>{initials}</span>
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
