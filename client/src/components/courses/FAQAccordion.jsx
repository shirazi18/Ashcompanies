import { useState } from 'react';
import styles from './FAQAccordion.module.css';

function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={styles.list}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question} className={styles.item}>
            <button
              type="button"
              className={styles.question}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              {faq.question}
              <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>+</span>
            </button>
            {isOpen && <p className={styles.answer}>{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default FAQAccordion;
