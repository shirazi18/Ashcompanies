import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/home/Hero';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import SocialStrip from '../../components/home/SocialStrip';
import ContactCTA from '../../components/home/ContactCTA';
import SectionHeading from '../../components/common/SectionHeading';
import CourseGrid from '../../components/courses/CourseGrid';
import GuideGrid from '../../components/guides/GuideGrid';
import TeamMemberCard from '../../components/team/TeamMemberCard';
import NewsCard from '../../components/news/NewsCard';
import EventCard from '../../components/events/EventCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Reveal from '../../components/common/Reveal';
import useFetch from '../../hooks/useFetch';
import { getCourses } from '../../api/courses';
import { getGuides } from '../../api/guides';
import { getTeam } from '../../api/team';
import { getNews } from '../../api/news';
import { getEvents } from '../../api/events';
import styles from './Home.module.css';

async function loadHomeData() {
  const [featuredCourses, guides, team, news, events] = await Promise.all([
    getCourses({ featured: true }),
    getGuides(),
    getTeam(),
    getNews(),
    getEvents(),
  ]);

  return {
    featuredCourses,
    latestGuides: guides.slice(0, 3),
    team,
    latestNews: news.slice(0, 3),
    upcomingEvents: events.slice(0, 3),
  };
}

function Home() {
  const fetcher = useCallback(loadHomeData, []);
  const { data, loading, error } = useFetch(fetcher, []);

  return (
    <>
      <Hero />

      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="Featured"
              title="Featured Video Courses"
              description="A hand-picked selection of our most popular courses."
            />
            {loading && <Loader />}
            {error && <EmptyState title="Couldn't load courses" description="Please try again shortly." />}
            {data && <CourseGrid courses={data.featuredCourses} />}
            <div className={styles.viewAll}>
              <Link to="/courses" className={styles.viewAllLink}>
                View All Courses →
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="PDF Guides"
              title="Latest Guides"
              description="Downloadable resources — preview free, then get the full version."
            />
            {loading && <Loader />}
            {data && data.latestGuides.length === 0 && <EmptyState title="No guides yet" />}
            {data && data.latestGuides.length > 0 && (
              <>
                <GuideGrid guides={data.latestGuides} />
                <div className={styles.viewAll}>
                  <Link to="/guides" className={styles.viewAllLink}>
                    View All Guides →
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <WhyChooseUs />
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Our Team" title="Meet the people behind the courses" align="center" />
            {loading && <Loader />}
            {data && (
              <div className={styles.teamGrid}>
                {data.team.map((member) => (
                  <TeamMemberCard key={member._id} member={member} />
                ))}
              </div>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Latest News" title="What's new at Ash Academy" />
            {loading && <Loader />}
            {data && data.latestNews.length === 0 && <EmptyState title="No news posts yet" />}
            {data && data.latestNews.length > 0 && (
              <div className={styles.newsGrid}>
                {data.latestNews.map((post) => (
                  <NewsCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Upcoming Events" title="Join us live" />
            {loading && <Loader />}
            {data && data.upcomingEvents.length === 0 && <EmptyState title="No upcoming events" />}
            {data && data.upcomingEvents.length > 0 && (
              <div className={styles.eventsGrid}>
                {data.upcomingEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <SocialStrip />
      </Reveal>
      <Reveal>
        <ContactCTA />
      </Reveal>
    </>
  );
}

export default Home;
