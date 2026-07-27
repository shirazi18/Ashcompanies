import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import FileUploadField from '../../components/FileUploadField';
import { getAllGuidesAdmin, createGuide, updateGuide } from '../../../api/guides';
import formStyles from '../../components/AdminForm.module.css';

const emptyForm = {
  title: '',
  coverImage: null,
  shortDescription: '',
  fullDescription: '',
  previewFile: null,
  price: 0,
  currency: 'USD',
  salesPlatform: '',
  externalUrl: '',
  isPublished: true,
};

function GuideForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getAllGuidesAdmin().then((guides) => {
      const guide = guides.find((g) => g._id === id);
      if (guide) setForm(guide);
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

    const payload = { ...form, price: Number(form.price) };

    try {
      if (isEdit) {
        await updateGuide(id, payload);
      } else {
        await createGuide(payload);
      }
      navigate('/admin/guides');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className={formStyles.title}>{isEdit ? 'Edit Guide' : 'Add Guide'}</h1>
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
          <span className={formStyles.label}>Short Description</span>
          <textarea
            name="shortDescription"
            rows={2}
            required
            value={form.shortDescription}
            onChange={handleChange}
            className={formStyles.textarea}
          />
        </label>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Full Description</span>
          <textarea
            name="fullDescription"
            rows={5}
            required
            value={form.fullDescription}
            onChange={handleChange}
            className={formStyles.textarea}
          />
        </label>

        <FileUploadField
          label="Free Preview PDF (optional)"
          value={form.previewFile}
          onChange={(file) => setForm((prev) => ({ ...prev, previewFile: file }))}
        />

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Price (USD)</span>
            <input
              type="number"
              min="0"
              name="price"
              required
              value={form.price}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Sales Platform</span>
            <input
              name="salesPlatform"
              required
              placeholder="Gumroad, Lemon Squeezy..."
              value={form.salesPlatform}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
        </div>

        <label className={formStyles.field}>
          <span className={formStyles.label}>External Purchase URL</span>
          <input name="externalUrl" required value={form.externalUrl} onChange={handleChange} className={formStyles.input} />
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
          <Button type="button" variant="secondary" size="md" onClick={() => navigate('/admin/guides')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default GuideForm;
