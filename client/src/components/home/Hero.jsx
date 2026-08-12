import Button from '../common/Button';
import FloatingIcons from './FloatingIcons';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero}>
      <FloatingIcons />
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>Video Courses by Ash Academy</span>
        <h1 className={styles.headline}>Learn the skills that move your career forward.</h1>
        <p className={styles.subtext}>
          Ash Academy creates focused, practical video courses taught by working professionals — available on the
          platforms you already use.
        </p>
        <div className={styles.actions}>
          <Button to="/courses" variant="accent" size="md">
            Explore Courses
          </Button>
          <Button to="/about" variant="secondary" size="md" className={styles.ctaOutline}>
            About Us
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
