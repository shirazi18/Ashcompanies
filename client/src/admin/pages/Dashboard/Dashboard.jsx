import { useCallback } from 'react';
import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import { getAllCoursesAdmin } from '../../../api/courses';
import { getContactMessages } from '../../../api/contact';
import { getAllEventsAdmin } from '../../../api/events';
import styles from './Dashboard.module.css';

async function loadDashboardData() {
  const [courses, messages, events] = await Promise.all([
    getAllCoursesAdmin(),
    getContactMessages(),
    getAllEventsAdmin(),
  ]);

  const upcomingEvents = events.filter((event) => new Date(event.startDate) >= new Date());

  return {
    courseCount: courses.length,
    unreadCount: messages.filter((m) => !m.isRead).length,
    upcomingCount: upcomingEvents.length,
  };
}

function Dashboard() {
  const fetcher = useCallback(loadDashboardData, []);
  const { data, loading, error } = useFetch(fetcher, []);

  if (loading) return <Loader />;
  if (error) return <EmptyState title="Couldn't load dashboard data" description="Check that the API server is running." />;

  return (
    <div>
      <h1 className={styles.title}>Dashboard</h1>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.value}>{data.courseCount}</span>
          <span className={styles.label}>Courses</span>
        </div>
        <div className={styles.card}>
          <span className={styles.value}>{data.unreadCount}</span>
          <span className={styles.label}>Unread Messages</span>
        </div>
        <div className={styles.card}>
          <span className={styles.value}>{data.upcomingCount}</span>
          <span className={styles.label}>Upcoming Events</span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
