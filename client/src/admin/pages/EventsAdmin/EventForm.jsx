import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import { getAllEventsAdmin, createEvent, updateEvent } from '../../../api/events';
import formStyles from '../../components/AdminForm.module.css';

const emptyForm = {
  title: '',
  coverImage: null,
  description: '',
  location: '',
  isOnline: false,
  startDate: '',
  endDate: '',
  registrationUrl: '',
  isPublished: true,
};

function toDateInputValue(value) {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
}

function EventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getAllEventsAdmin().then((events) => {
      const event = events.find((e) => e._id === id);
      if (event) {
        setForm({
          ...event,
          startDate: toDateInputValue(event.startDate),
          endDate: toDateInputValue(event.endDate),
        });
      }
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
        await updateEvent(id, form);
      } else {
        await createEvent(form);
      }
      navigate('/admin/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className={formStyles.title}>{isEdit ? 'Edit Event' : 'Add Event'}</h1>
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
          <span className={formStyles.label}>Description</span>
          <textarea
            name="description"
            rows={5}
            required
            value={form.description}
            onChange={handleChange}
            className={formStyles.textarea}
          />
        </label>

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Location</span>
            <input
              name="location"
              required
              placeholder="Online — Zoom, or a physical address"
              value={form.location}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={`${formStyles.field} ${formStyles.checkboxField}`}>
            <input type="checkbox" name="isOnline" checked={form.isOnline} onChange={handleChange} />
            <span className={formStyles.label}>This is an online event</span>
          </label>
        </div>

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Start Date</span>
            <input
              type="date"
              name="startDate"
              required
              value={form.startDate}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>End Date</span>
            <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className={formStyles.input} />
          </label>
        </div>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Registration URL</span>
          <input
            name="registrationUrl"
            placeholder="https://..."
            value={form.registrationUrl}
            onChange={handleChange}
            className={formStyles.input}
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
          <Button type="button" variant="secondary" size="md" onClick={() => navigate('/admin/events')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default EventForm;
