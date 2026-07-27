import GuideCard from './GuideCard';
import EmptyState from '../common/EmptyState';
import styles from './GuideGrid.module.css';

function GuideGrid({ guides }) {
  if (!guides.length) {
    return <EmptyState title="No guides found" description="Check back soon for new PDF guides." />;
  }

  return (
    <div className={styles.grid}>
      {guides.map((guide) => (
        <GuideCard key={guide._id} guide={guide} />
      ))}
    </div>
  );
}

export default GuideGrid;
