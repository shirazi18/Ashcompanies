import styles from './CurriculumList.module.css';

function CurriculumList({ curriculum }) {
  return (
    <div className={styles.list}>
      {curriculum.map((section) => (
        <div key={section.sectionTitle} className={styles.section}>
          <h4 className={styles.sectionTitle}>{section.sectionTitle}</h4>
          <ul className={styles.lessons}>
            {section.lessons.map((lesson) => (
              <li key={lesson} className={styles.lesson}>
                {lesson}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default CurriculumList;
