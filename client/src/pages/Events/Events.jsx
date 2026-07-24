import SectionHeading from '../../components/common/SectionHeading';
import EventCard from '../../components/events/EventCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getEvents } from '../../api/events';
import styles from './Events.module.css';

function Events() {
  const { data: events, loading, error } = useFetch(getEvents, []);

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Events" title="Join us live" description="Workshops and sessions hosted by our team." />
        {loading && <Loader />}
        {error && <EmptyState title="Couldn't load events" description="Please try again shortly." />}
        {events && events.length === 0 && <EmptyState title="No upcoming events" />}
        {events && events.length > 0 && (
          <div className={styles.grid}>
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Events;
