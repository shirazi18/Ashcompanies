import styles from './EmptyState.module.css';

function EmptyState({ title = 'Nothing here yet', description }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export default EmptyState;
