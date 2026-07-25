import styles from './GlassPanel.module.css';

export default function GlassPanel({ children, className = '', padding = 'lg', border = true, hover = false }) {
  const classes = [
    styles.panel,
    styles[padding],
    border && styles.withBorder,
    hover && styles.withHover,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
