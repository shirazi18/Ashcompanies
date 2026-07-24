import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useFetch from '../../hooks/useFetch';
import { getEventBySlug } from '../../api/events';
import { formatDateRange } from '../../utils/formatDate';
import styles from './EventDetails.module.css';

function EventDetails() {
  const { slug } = useParams();
  const fetcher = useCallback(() => getEventBySlug(slug), [slug]);
  const { data: event, loading, error } = useFetch(fetcher, [slug]);

  if (loading) {
    return (
      <section className="section container">
        <Loader />
      </section>
    );
  }

  if (error || !event) {
    return (
      <section className="section container">
        <EmptyState title="Event not found" description="This event may have already ended or been removed." />
        <div className={styles.backLinkWrap}>
          <Link to="/events" className={styles.backLink}>
            ← Back to Events
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="section">
      <div className={`container ${styles.wrap}`}>
        <Link to="/events" className={styles.backLink}>
          ← Back to Events
        </Link>
        <Badge variant="accent">{event.isOnline ? 'Online' : event.location}</Badge>
        <h1 className={styles.title}>{event.title}</h1>
        <span className={styles.date}>{formatDateRange(event.startDate, event.endDate)}</span>
        <img src={event.coverImage.url} alt={event.title} className={styles.coverImage} />
        <p className={styles.description}>{event.description}</p>
        {event.registrationUrl && (
          <Button href={event.registrationUrl} variant="accent" size="md">
            Register Now
          </Button>
        )}
      </div>
    </article>
  );
}

export default EventDetails;
