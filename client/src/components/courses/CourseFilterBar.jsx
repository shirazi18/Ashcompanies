import styles from './CourseFilterBar.module.css';

function CourseFilterBar({
  categories,
  levels,
  languages,
  activeCategory,
  activeLevel,
  activeLanguage,
  onCategoryChange,
  onLevelChange,
  onLanguageChange,
}) {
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

      {languages.length > 1 && (
        <div className={styles.group}>
          <button
            type="button"
            className={`${styles.pill} ${activeLanguage === 'All' ? styles.pillActive : ''}`}
            onClick={() => onLanguageChange('All')}
          >
            All Languages
          </button>
          {languages.map((language) => (
            <button
              key={language}
              type="button"
              className={`${styles.pill} ${activeLanguage === language ? styles.pillActive : ''}`}
              onClick={() => onLanguageChange(language)}
            >
              {language}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseFilterBar;
