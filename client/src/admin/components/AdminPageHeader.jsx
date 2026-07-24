import Button from '../../components/common/Button';
import styles from './AdminPageHeader.module.css';

function AdminPageHeader({ title, addTo, addLabel = 'Add New' }) {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {addTo && (
        <Button to={addTo} variant="accent" size="sm">
          {addLabel}
        </Button>
      )}
    </div>
  );
}

export default AdminPageHeader;
