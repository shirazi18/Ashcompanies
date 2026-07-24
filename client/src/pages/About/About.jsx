import SectionHeading from '../../components/common/SectionHeading';
import TeamMemberCard from '../../components/team/TeamMemberCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getTeam } from '../../api/team';
import styles from './About.module.css';

function About() {
  const { data: team, loading, error } = useFetch(getTeam, []);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className={styles.intro}>
            <span className={styles.eyebrow}>About Us</span>
            <h1 className={styles.title}>We build focused courses, not bloated platforms.</h1>
            <p className={styles.lead}>
              Ash Academy started with a simple idea: teach practical, professional-level skills in courses short
              enough to finish and clear enough to actually apply. We keep our team small, our courses focused, and
              our teaching honest.
            </p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.storySection}`}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyCard}>
            <h2 className={styles.storyTitle}>Our Mission</h2>
            <p className={styles.storyText}>
              To make professional-level design and brand education accessible through short, practical video
              courses — taught by people who do this work every day, distributed on the platforms learners already
              trust.
            </p>
          </div>
          <div className={styles.storyCard}>
            <h2 className={styles.storyTitle}>Our Approach</h2>
            <p className={styles.storyText}>
              No bloated dashboards, no filler lessons. Every course is scoped tightly around a single, practical
              outcome, and every instructor teaches from real, hands-on experience.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Team" title="The people behind Ash Academy" align="center" />
          {loading && <Loader />}
          {error && <EmptyState title="Couldn't load the team" description="Please try again shortly." />}
          {team && (
            <div className={styles.teamGrid}>
              {team.map((member) => (
                <TeamMemberCard key={member._id} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default About;
