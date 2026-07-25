import { FiChevronRight, FiImage } from 'react-icons/fi';
import styles from './VehicleCard.module.css';

export default function VehicleCard({ vehicle, index = 0 }) {
  const {
    id,
    year,
    make,
    model,
    trim,
    horsepower,
    displacement_l,
    transmission,
    drive_type,
    image_url,
    image_type,
    recall_count,
  } = vehicle;

  const delay = Math.min(index * 0.04, 0.4);
  const displayName = trim ? `${year} ${make} ${model} ${trim}` : `${year} ${make} ${model}`;

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={styles.glow} />

      <div className={styles.imageWrapper}>
        {image_url ? (
          <img
            src={image_url}
            alt={displayName}
            className={styles.image}
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={styles.imagePlaceholder} style={{ display: image_url ? 'none' : 'flex' }}>
          <FiImage className={styles.placeholderIcon} />
        </div>
        {image_type && (
          <span className={styles.imageBadge}>{image_type}</span>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.yearBadge}>{year}</span>
          {recall_count > 0 && (
            <span className={styles.recallBadge}>{recall_count} recall{recall_count !== 1 ? 's' : ''}</span>
          )}
        </div>

        <h3 className={styles.name}>{displayName}</h3>

        <div className={styles.specs}>
          {horsepower && (
            <span className={styles.spec}>{horsepower} HP</span>
          )}
          {displacement_l && (
            <span className={styles.spec}>{displacement_l}L</span>
          )}
          {transmission && (
            <span className={styles.spec}>{transmission}</span>
          )}
          {drive_type && (
            <span className={styles.spec}>{drive_type}</span>
          )}
        </div>
      </div>

      <div className={styles.action}>
        <FiChevronRight className={styles.arrow} />
      </div>
    </article>
  );
}
