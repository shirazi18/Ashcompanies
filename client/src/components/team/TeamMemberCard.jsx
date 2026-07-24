import SocialIcon from '../common/SocialIcon';
import styles from './TeamMemberCard.module.css';

function TeamMemberCard({ member }) {
  const socials = [
    { platform: 'Instagram', url: member.instagramUrl },
    { platform: 'LinkedIn', url: member.linkedinUrl },
    { platform: 'YouTube', url: member.youtubeOrTiktokUrl },
  ].filter((s) => s.url);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={member.profileImage.url} alt={member.fullName} className={styles.image} loading="lazy" />
      </div>
      <h3 className={styles.name}>{member.fullName}</h3>
      <p className={styles.role}>{member.role}</p>
      <p className={styles.bio}>{member.bio}</p>
      <div className={styles.socialRow}>
        {socials.map((s) => (
          <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" aria-label={s.platform} className={styles.socialLink}>
            <SocialIcon platform={s.platform} />
          </a>
        ))}
      </div>
    </article>
  );
}

export default TeamMemberCard;
