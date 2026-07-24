import { useState } from 'react';
import Button from '../../../components/common/Button';
import { changePassword } from '../../../api/auth';
import formStyles from '../../components/AdminForm.module.css';

const emptyForm = { currentPassword: '', newPassword: '', confirmPassword: '' };

function Settings() {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSuccess(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess(false);

    if (form.newPassword !== form.confirmPassword) {
      setError('New password and confirmation do not match');
      return;
    }

    setSubmitting(true);

    try {
      await changePassword(form.currentPassword, form.newPassword);
      setForm(emptyForm);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className={formStyles.title}>Settings</h1>
      <form className={formStyles.form} onSubmit={handleSubmit}>
        <label className={formStyles.field}>
          <span className={formStyles.label}>Current Password</span>
          <input
            type="password"
            name="currentPassword"
            required
            autoComplete="current-password"
            value={form.currentPassword}
            onChange={handleChange}
            className={formStyles.input}
          />
        </label>

        <label className={formStyles.field}>
          <span className={formStyles.label}>New Password</span>
          <input
            type="password"
            name="newPassword"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.newPassword}
            onChange={handleChange}
            className={formStyles.input}
          />
          <span className={formStyles.hint}>At least 8 characters.</span>
        </label>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Confirm New Password</span>
          <input
            type="password"
            name="confirmPassword"
            required
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={formStyles.input}
          />
        </label>

        {error && <p className={formStyles.error}>{error}</p>}
        {success && <p className={formStyles.success}>Password updated successfully.</p>}

        <div className={formStyles.actions}>
          <Button type="submit" variant="accent" size="md" disabled={submitting}>
            {submitting ? 'Saving…' : 'Change Password'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
