import Button from '../../components/common/Button';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>The page you're looking for doesn't exist or has moved.</p>
        <Button to="/" variant="primary" size="md">
          Back to Home
        </Button>
      </div>
    </section>
  );
}

export default NotFound;
