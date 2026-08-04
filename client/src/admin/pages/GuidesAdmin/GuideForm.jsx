import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import FileUploadField from '../../components/FileUploadField';
import { getAllGuidesAdmin, createGuide, updateGuide } from '../../../api/guides';
import formStyles from '../../components/AdminForm.module.css';

const emptyVersion = { price: '', purchaseLinks: [{ platform: '', url: '' }] };

const emptyForm = {
  title: '',
  coverImage: null,
  category: '',
  language: 'English',
  fullDescription: '',
  previewFile: null,
  shortVersion: { ...emptyVersion, purchaseLinks: [{ platform: '', url: '' }] },
  longVersion: { ...emptyVersion, purchaseLinks: [{ platform: '', url: '' }] },
  isPublished: true,
};

function VersionFields({ label, version, onChange }) {
  function handlePriceChange(event) {
    onChange({ ...version, price: event.target.value });
  }

  function handleLinkChange(index, field, value) {
    const links = [...version.purchaseLinks];
    links[index] = { ...links[index], [field]: value };
    onChange({ ...version, purchaseLinks: links });
  }

  function addLink() {
    onChange({ ...version, purchaseLinks: [...version.purchaseLinks, { platform: '', url: '' }] });
  }

  function removeLink(index) {
    onChange({ ...version, purchaseLinks: version.purchaseLinks.filter((_, i) => i !== index) });
  }

  return (
    <div className={formStyles.repeatBlock}>
      <span className={formStyles.label}>{label}</span>
      <input
        type="number"
        min="0"
        placeholder="Price (USD) — leave empty if this version isn't offered"
        value={version.price}
        onChange={handlePriceChange}
        className={formStyles.input}
      />

      <span className={formStyles.hint}>Sales links (one per platform)</span>
      {version.purchaseLinks.map((link, index) => (
        <div key={index} className={formStyles.repeatRow}>
          <input
            placeholder="Platform (e.g. Hotmart)"
            value={link.platform}
            onChange={(e) => handleLinkChange(index, 'platform', e.target.value)}
            className={formStyles.input}
          />
          <input
            placeholder="URL"
            value={link.url}
            onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
            className={formStyles.input}
          />
          <button type="button" className={formStyles.removeBtn} onClick={() => removeLink(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className={formStyles.addBtn} onClick={addLink}>
        + Add sales link
      </button>
    </div>
  );
}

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
      if (guide) {
        setForm({
          ...guide,
          category: guide.category || '',
          language: guide.language || 'English',
          shortVersion: {
            price: guide.shortVersion?.price ?? '',
            purchaseLinks: guide.shortVersion?.purchaseLinks?.length ? guide.shortVersion.purchaseLinks : [{ platform: '', url: '' }],
          },
          longVersion: {
            price: guide.longVersion?.price ?? '',
            purchaseLinks: guide.longVersion?.purchaseLinks?.length ? guide.longVersion.purchaseLinks : [{ platform: '', url: '' }],
          },
        });
      }
      setLoading(false);
    });
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function buildVersionPayload(version) {
    // Explicitly null (not undefined) so the backend clears any previously
    // saved version instead of leaving it untouched — undefined gets
    // dropped by JSON.stringify and would silently keep the old value.
    if (version.price === '' || version.price === null || version.price === undefined) return null;

    return {
      price: Number(version.price),
      purchaseLinks: version.purchaseLinks.filter((link) => link.platform.trim() && link.url.trim()),
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.coverImage?.url) {
      setError('Please upload a cover image');
      return;
    }

    const shortVersion = buildVersionPayload(form.shortVersion);
    const longVersion = buildVersionPayload(form.longVersion);

    if (!shortVersion && !longVersion) {
      setError('Please set a price for at least one version (Short or Long)');
      return;
    }

    setSubmitting(true);
    setError('');

    const payload = { ...form, shortVersion, longVersion };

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

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Category</span>
            <input
              name="category"
              placeholder="e.g. Business, Marketing, Design"
              value={form.category}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Language</span>
            <input
              name="language"
              required
              placeholder="e.g. English, Turkish, German..."
              value={form.language}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
        </div>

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

        <VersionFields
          label="Short Version"
          version={form.shortVersion}
          onChange={(shortVersion) => setForm((prev) => ({ ...prev, shortVersion }))}
        />

        <VersionFields
          label="Long Version"
          version={form.longVersion}
          onChange={(longVersion) => setForm((prev) => ({ ...prev, longVersion }))}
        />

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
