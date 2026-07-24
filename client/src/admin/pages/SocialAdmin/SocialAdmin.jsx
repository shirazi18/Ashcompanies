import { useState } from 'react';
import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Button from '../../../components/common/Button';
import { getSocialLinks, createSocialLink, updateSocialLink, deleteSocialLink } from '../../../api/social';
import styles from './SocialAdmin.module.css';

const platforms = ['Instagram', 'LinkedIn', 'YouTube', 'TikTok', 'Facebook', 'X', 'Other'];
const emptyForm = { platform: 'Instagram', url: '', order: 0 };

function SocialAdmin() {
  const { data: links, loading, error, refetch } = useFetch(getSocialLinks, []);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: name === 'order' ? Number(value) : value }));
  }

  function startEdit(link) {
    setEditingId(link._id);
    setForm({ platform: link.platform, url: link.url, order: link.order });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFormError('');

    try {
      if (editingId) {
        await updateSocialLink(editingId, form);
      } else {
        await createSocialLink(form);
      }
      cancelEdit();
      refetch();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this social link?')) return;
    await deleteSocialLink(id);
    refetch();
  }

  return (
    <div>
      <h1 className={styles.title}>Social Media Links</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <select name="platform" value={form.platform} onChange={handleChange} className={styles.select}>
          {platforms.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <input
          type="url"
          name="url"
          placeholder="https://..."
          required
          value={form.url}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="number"
          name="order"
          placeholder="Order"
          value={form.order}
          onChange={handleChange}
          className={styles.orderInput}
        />
        <Button type="submit" variant="accent" size="sm" disabled={submitting}>
          {editingId ? 'Update' : 'Add'}
        </Button>
        {editingId && (
          <Button type="button" variant="secondary" size="sm" onClick={cancelEdit}>
            Cancel
          </Button>
        )}
      </form>
      {formError && <p className={styles.error}>{formError}</p>}

      {loading && <Loader />}
      {error && <EmptyState title="Couldn't load social links" />}
      {links && links.length === 0 && <EmptyState title="No social links yet" />}

      {links && links.length > 0 && (
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link._id} className={styles.row}>
              <span className={styles.platform}>{link.platform}</span>
              <a href={link.url} target="_blank" rel="noreferrer" className={styles.url}>
                {link.url}
              </a>
              <div className={styles.actions}>
                <button type="button" className={styles.editBtn} onClick={() => startEdit(link)}>
                  Edit
                </button>
                <button type="button" className={styles.deleteBtn} onClick={() => handleDelete(link._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SocialAdmin;
