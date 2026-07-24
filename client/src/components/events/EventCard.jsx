import { Link } from 'react-router-dom';
import { formatDateRange } from '../../utils/formatDate';
import Badge from '../common/Badge';
import styles from './EventCard.module.css';

function EventCard({ event }) {
  return (
    <Link to={`/events/${event.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={event.coverImage.url} alt={event.title} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.body}>
        <Badge variant="accent">{event.isOnline ? 'Online' : event.location}</Badge>
        <h3 className={styles.title}>{event.title}</h3>
        <span className={styles.date}>{formatDateRange(event.startDate, event.endDate)}</span>
        <p className={styles.description}>{event.description}</p>
      </div>
    </Link>
  );
}

export default EventCard;
