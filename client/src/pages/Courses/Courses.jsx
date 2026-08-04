import { useMemo, useState } from 'react';
import SectionHeading from '../../components/common/SectionHeading';
import CourseFilterBar from '../../components/courses/CourseFilterBar';
import CourseGrid from '../../components/courses/CourseGrid';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getCourses } from '../../api/courses';
import styles from './Courses.module.css';

function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All');
  const [activeLanguage, setActiveLanguage] = useState('All');
  const [search, setSearch] = useState('');
  const { data: courses, loading, error } = useFetch(getCourses, []);

  const categories = useMemo(() => [...new Set((courses || []).map((c) => c.category))], [courses]);
  const levels = useMemo(() => [...new Set((courses || []).map((c) => c.level))], [courses]);
  const languages = useMemo(() => [...new Set((courses || []).map((c) => c.language).filter(Boolean))], [courses]);

  const filteredCourses = (courses || []).filter((course) => {
    const categoryMatch = activeCategory === 'All' || course.category === activeCategory;
    const levelMatch = activeLevel === 'All' || course.level === activeLevel;
    const languageMatch = activeLanguage === 'All' || course.language === activeLanguage;
    const query = search.trim().toLowerCase();
    const searchMatch =
      !query || course.title.toLowerCase().includes(query) || course.shortDescription.toLowerCase().includes(query);
    return categoryMatch && levelMatch && languageMatch && searchMatch;
  });

  return (
    <section className="section">
      <div className={`container ${styles.header}`}>
        <SectionHeading
          eyebrow="Video Courses"
          title="Learn something new"
          description="Practical, focused video courses — sold on the platforms you already trust."
        />
      </div>
      <div className="container">
        {loading && <Loader />}
        {error && <EmptyState title="Couldn't load courses" description="Please try again shortly." />}
        {courses && (
          <>
            <div className={styles.controls}>
              <input
                type="text"
                placeholder="Search courses…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              <CourseFilterBar
                categories={categories}
                levels={levels}
                languages={languages}
                activeCategory={activeCategory}
                activeLevel={activeLevel}
                activeLanguage={activeLanguage}
                onCategoryChange={setActiveCategory}
                onLevelChange={setActiveLevel}
                onLanguageChange={setActiveLanguage}
              />
            </div>
            <CourseGrid courses={filteredCourses} />
          </>
        )}
      </div>
    </section>
  );
}

export default Courses;
