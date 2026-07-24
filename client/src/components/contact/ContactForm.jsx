import { useState } from 'react';
import Button from '../common/Button';
import { sendContactMessage } from '../../api/contact';
import styles from './ContactForm.module.css';

const initialForm = { fullName: '', email: '', phone: '', subject: '', message: '' };

function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      await sendContactMessage(form);
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('idle');
      setErrorMessage(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.success}>
        <h3>Message sent</h3>
        <p>Thanks for reaching out — our team will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Full Name</span>
          <input
            type="text"
            name="fullName"
            required
            value={form.fullName}
            onChange={handleChange}
            className={styles.input}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className={styles.input}
          />
        </label>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Phone Number</span>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={styles.input} />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Subject</span>
          <input
            type="text"
            name="subject"
            required
            value={form.subject}
            onChange={handleChange}
            className={styles.input}
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>Message</span>
        <textarea
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          className={styles.textarea}
        />
      </label>

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      <Button type="submit" variant="accent" size="md" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}

export default ContactForm;
