import SectionHeading from '../../components/common/SectionHeading';
import ContactForm from '../../components/contact/ContactForm';
import SocialIcon from '../../components/common/SocialIcon';
import useFetch from '../../hooks/useFetch';
import { getSocialLinks } from '../../api/social';
import styles from './Contact.module.css';

function Contact() {
  const { data: socialLinks } = useFetch(getSocialLinks, []);

  return (
    <section className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch"
            description="Have a question about a course, partnership, or press inquiry? Send us a message."
          />
          <ContactForm />
        </div>

        <div className={styles.sidebar}>
          <div className={styles.infoBlock}>
            <h3 className={styles.infoTitle}>Email</h3>
            <p className={styles.infoText}>hello@ashacademy.com</p>
          </div>
          {socialLinks && socialLinks.length > 0 && (
            <div className={styles.infoBlock}>
              <h3 className={styles.infoTitle}>Follow Us</h3>
              <div className={styles.socialRow}>
                {socialLinks.map((link) => (
                  <a
                    key={link._id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.platform}
                    className={styles.socialLink}
                  >
                    <SocialIcon platform={link.platform} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
