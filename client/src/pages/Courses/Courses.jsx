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
  const { data: courses, loading, error } = useFetch(getCourses, []);

  const categories = useMemo(() => [...new Set((courses || []).map((c) => c.category))], [courses]);
  const levels = useMemo(() => [...new Set((courses || []).map((c) => c.level))], [courses]);

  const filteredCourses = (courses || []).filter((course) => {
    const categoryMatch = activeCategory === 'All' || course.category === activeCategory;
    const levelMatch = activeLevel === 'All' || course.level === activeLevel;
    return categoryMatch && levelMatch;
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
            <CourseFilterBar
              categories={categories}
              levels={levels}
              activeCategory={activeCategory}
              activeLevel={activeLevel}
              onCategoryChange={setActiveCategory}
              onLevelChange={setActiveLevel}
            />
            <CourseGrid courses={filteredCourses} />
          </>
        )}
      </div>
    </section>
  );
}

export default Courses;
