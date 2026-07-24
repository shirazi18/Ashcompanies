import styles from './CourseFilterBar.module.css';

function CourseFilterBar({ categories, levels, activeCategory, activeLevel, onCategoryChange, onLevelChange }) {
  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <button
          type="button"
          className={`${styles.pill} ${activeCategory === 'All' ? styles.pillActive : ''}`}
          onClick={() => onCategoryChange('All')}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`${styles.pill} ${activeCategory === category ? styles.pillActive : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.group}>
        <button
          type="button"
          className={`${styles.pill} ${activeLevel === 'All' ? styles.pillActive : ''}`}
          onClick={() => onLevelChange('All')}
        >
          All Levels
        </button>
        {levels.map((level) => (
          <button
            key={level}
            type="button"
            className={`${styles.pill} ${activeLevel === level ? styles.pillActive : ''}`}
            onClick={() => onLevelChange(level)}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CourseFilterBar;
