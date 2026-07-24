import CourseCard from './CourseCard';
import EmptyState from '../common/EmptyState';
import styles from './CourseGrid.module.css';

function CourseGrid({ courses }) {
  if (!courses.length) {
    return <EmptyState title="No courses found" description="Try adjusting your filters." />;
  }

  return (
    <div className={styles.grid}>
      {courses.map((course) => (
        <CourseCard key={course._id} course={course} />
      ))}
    </div>
  );
}

export default CourseGrid;
