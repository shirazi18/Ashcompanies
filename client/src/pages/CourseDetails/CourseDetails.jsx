import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CurriculumList from '../../components/courses/CurriculumList';
import FAQAccordion from '../../components/courses/FAQAccordion';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import { getCourseBySlug, getCourseMaterialUrl } from '../../api/courses';
import styles from './CourseDetails.module.css';

function CourseDetails() {
  const { slug } = useParams();
  const fetcher = useCallback(() => getCourseBySlug(slug), [slug]);
  const { data: course, loading, error } = useFetch(fetcher, [slug]);

  if (loading) {
    return (
      <section className="section container">
        <Loader />
      </section>
    );
  }

  if (error || !course) {
    return (
      <section className="section container">
        <EmptyState title="Course not found" description="This course may have been removed or renamed." />
        <div className={styles.backLinkWrap}>
          <Link to="/courses" className={styles.backLink}>
            ← Back to Courses
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section">
        <div className={`container ${styles.top}`}>
          <div className={styles.media}>
            <img src={course.coverImage.url} alt={course.title} className={styles.coverImage} />
          </div>

          <div className={styles.summary}>
            <div className={styles.badges}>
              <Badge>{course.category}</Badge>
              <Badge variant="accent">{course.level}</Badge>
              {course.language && course.language !== 'English' && <Badge>{course.language}</Badge>}
            </div>
            <h1 className={styles.title}>{course.title}</h1>
            <p className={styles.shortDescription}>{course.shortDescription}</p>

            <div className={styles.metaRow}>
              <span>{course.duration}</span>
              <span>·</span>
              <span>Sold on {course.salesPlatform}</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>${course.price}</span>
              <Button href={course.externalUrl} variant="accent" size="md">
                Buy on {course.salesPlatform}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.detailGrid}`}>
          <div className={styles.main}>
            <div className={styles.block}>
              <h2 className={styles.blockTitle}>About This Course</h2>
              <p className={styles.blockText}>{course.fullDescription}</p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Who This Course Is For</h2>
              <ul className={styles.checkList}>
                {course.whoIsThisFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>What You'll Learn</h2>
              <ul className={styles.checkList}>
                {course.whatYouWillLearn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Curriculum</h2>
              <CurriculumList curriculum={course.curriculum} />
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Frequently Asked Questions</h2>
              <FAQAccordion faqs={course.faqs} />
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.instructorCard}>
              <img src={course.instructor.image} alt={course.instructor.name} className={styles.instructorImage} />
              <h3 className={styles.instructorName}>{course.instructor.name}</h3>
              <p className={styles.instructorBio}>{course.instructor.bio}</p>
            </div>
            <div className={styles.ctaCard}>
              <span className={styles.price}>${course.price}</span>
              <Button href={course.externalUrl} variant="accent" size="md" className={styles.fullWidth}>
                Buy on {course.salesPlatform}
              </Button>
            </div>

            {course.materialPdf?.url && (
              <div className={styles.instructorCard}>
                <h3 className={styles.instructorName}>Course Material</h3>
                <p className={styles.instructorBio}>Download the accompanying PDF for this course.</p>
                <Button
                  href={getCourseMaterialUrl(course.slug)}
                  variant="secondary"
                  size="sm"
                  className={styles.fullWidth}
                  target="_self"
                >
                  Download PDF
                </Button>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

export default CourseDetails;
