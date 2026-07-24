import Button from '../common/Button';
import styles from './ContactCTA.module.css';

function ContactCTA() {
  return (
    <section className="section">
      <div className={`container ${styles.banner}`}>
        <div>
          <h2 className={styles.title}>Have a question, or want to collaborate?</h2>
          <p className={styles.text}>Reach out and our team will get back to you shortly.</p>
        </div>
        <Button to="/contact" variant="accent" size="md">
          Get in Touch
        </Button>
      </div>
    </section>
  );
}

export default ContactCTA;
