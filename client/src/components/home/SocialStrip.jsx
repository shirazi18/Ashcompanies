import { getSocialLinks } from '../../api/social';
import useFetch from '../../hooks/useFetch';
import SocialIcon from '../common/SocialIcon';
import SectionHeading from '../common/SectionHeading';
import styles from './SocialStrip.module.css';

function SocialStrip() {
  const { data: socialLinks } = useFetch(getSocialLinks, []);

  if (!socialLinks || socialLinks.length === 0) return null;

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Stay Connected" title="Follow us for updates" align="center" />
        <div className={styles.row}>
          {socialLinks.map((link) => (
            <a key={link._id} href={link.url} target="_blank" rel="noreferrer" className={styles.link}>
              <SocialIcon platform={link.platform} className={styles.icon} />
              <span>{link.platform}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SocialStrip;
