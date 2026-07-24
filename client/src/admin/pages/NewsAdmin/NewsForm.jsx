import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import { getAllNewsAdmin, createNews, updateNews } from '../../../api/news';
import formStyles from '../../components/AdminForm.module.css';

const emptyForm = { title: '', coverImage: null, excerpt: '', content: '', isPublished: true };

function NewsForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getAllNewsAdmin().then((posts) => {
      const post = posts.find((p) => p._id === id);
      if (post) setForm(post);
      setLoading(false);
    });
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.coverImage?.url) {
      setError('Please upload a cover image');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      if (isEdit) {
        await updateNews(id, form);
      } else {
        await createNews(form);
      }
      navigate('/admin/news');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className={formStyles.title}>{isEdit ? 'Edit News Post' : 'Add News Post'}</h1>
      <form className={formStyles.form} onSubmit={handleSubmit}>
        <ImageUploadField
          label="Cover Image"
          value={form.coverImage}
          onChange={(img) => setForm((prev) => ({ ...prev, coverImage: img }))}
        />

        <label className={formStyles.field}>
          <span className={formStyles.label}>Title</span>
          <input name="title" required value={form.title} onChange={handleChange} className={formStyles.input} />
        </label>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Excerpt</span>
          <textarea
            name="excerpt"
            rows={2}
            required
            value={form.excerpt}
            onChange={handleChange}
            className={formStyles.textarea}
          />
        </label>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Content</span>
          <textarea
            name="content"
            rows={10}
            required
            value={form.content}
            onChange={handleChange}
            className={formStyles.textarea}
          />
        </label>

        <label className={`${formStyles.field} ${formStyles.checkboxField}`}>
          <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} />
          <span className={formStyles.label}>Published</span>
        </label>

        {error && <p className={formStyles.error}>{error}</p>}

        <div className={formStyles.actions}>
          <Button type="submit" variant="accent" size="md" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save'}
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={() => navigate('/admin/news')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default NewsForm;
