import styles from './GuideFilterBar.module.css';

function GuideFilterBar({ categories, languages, activeCategory, activeLanguage, onCategoryChange, onLanguageChange }) {
  const showCategories = categories.length > 0;
  const showLanguages = languages.length > 1;

  if (!showCategories && !showLanguages) return null;

  return (
    <div className={styles.wrap}>
      {showCategories && (
        <div className={styles.bar}>
          <button
            type="button"
            className={`${styles.pill} ${activeCategory === 'All' ? styles.pillActive : ''}`}
            onClick={() => onCategoryChange('All')}
          >
            All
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
      )}

      {showLanguages && (
        <div className={styles.bar}>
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

export default GuideFilterBar;
