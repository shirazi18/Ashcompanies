import { Link } from 'react-router-dom';
import { getSocialLinks } from '../../api/social';
import useFetch from '../../hooks/useFetch';
import SocialIcon from '../common/SocialIcon';
import styles from './Footer.module.css';

function Footer() {
  const year = new Date().getFullYear();
  const { data: socialLinks } = useFetch(getSocialLinks, []);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <span className={styles.logo}>Ash Academy</span>
          <p className={styles.tagline}>Video courses that turn skills into careers.</p>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Video Courses</Link>
          <Link to="/guides">PDF Guides</Link>
          <Link to="/news">News</Link>
          <Link to="/events">Events</Link>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Company</h3>
          <Link to="/contact">Contact</Link>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Follow</h3>
          <div className={styles.socialRow}>
            {(socialLinks || []).map((link) => (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                aria-label={link.platform}
                className={styles.socialIconLink}
              >
                <SocialIcon platform={link.platform} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>&copy; {year} Ash Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
