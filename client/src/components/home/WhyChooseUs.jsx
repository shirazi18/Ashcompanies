import SectionHeading from '../common/SectionHeading';
import styles from './WhyChooseUs.module.css';

const reasons = [
  {
    title: 'Taught by Practitioners',
    description: 'Every course is built and taught by people who do this work professionally, every day.',
  },
  {
    title: 'Focused, Not Bloated',
    description: 'Short, practical courses that respect your time — no filler, no unnecessary modules.',
  },
  {
    title: 'Sold Where You Trust',
    description: 'Courses are available on established platforms like Udemy, Gumroad, and Lemon Squeezy.',
  },
  {
    title: 'A Real, Small Team',
    description: 'You can reach out to an actual person on our team — not a support ticket queue.',
  },
];

function WhyChooseUs() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading eyebrow="Why Ash Academy" title="A better way to learn" align="center" />
        <div className={styles.grid}>
          {reasons.map((reason) => (
            <div key={reason.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{reason.title}</h3>
              <p className={styles.cardText}>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
