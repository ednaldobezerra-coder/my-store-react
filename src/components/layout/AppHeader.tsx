import styles from "./AppHeader.module.css";

interface AppHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  variant?: "default" | "highlight";
}

function AppHeader({
  badge,
  title,
  subtitle,
  primaryButtonLabel,
  secondaryButtonLabel,
  onPrimaryClick,
  onSecondaryClick,
  variant = "default",
}: AppHeaderProps) {
  return (
    <header
      className={`${styles.header} ${
        variant === "highlight" ? styles.highlightHeader : ""
      }`}
    >
      <div className={styles.content}>
        <div className={styles.textBlock}>
          {badge && <p className={styles.badge}>{badge}</p>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        {(primaryButtonLabel || secondaryButtonLabel) && (
          <div className={styles.actionsPanel}>
            {primaryButtonLabel && (
              <button className={styles.primaryButton} onClick={onPrimaryClick}>
                {primaryButtonLabel}
              </button>
            )}

            {secondaryButtonLabel && (
              <button className={styles.secondaryButton} onClick={onSecondaryClick}>
                {secondaryButtonLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default AppHeader;