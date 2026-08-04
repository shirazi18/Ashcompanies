import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import FileUploadField from '../../components/FileUploadField';
import { getAllCoursesAdmin, createCourse, updateCourse } from '../../../api/courses';
import formStyles from '../../components/AdminForm.module.css';

const levels = ['Beginner', 'Intermediate', 'Advanced'];

const emptyForm = {
  title: '',
  coverImage: null,
  promoVideoUrl: '',
  materialPdf: null,
  shortDescription: '',
  fullDescription: '',
  category: '',
  language: 'English',
  level: 'Beginner',
  duration: '',
  price: 0,
  currency: 'USD',
  salesPlatform: '',
  externalUrl: '',
  whoIsThisFor: [''],
  whatYouWillLearn: [''],
  curriculum: [{ sectionTitle: '', lessons: [''] }],
  instructor: { name: '', bio: '', image: '' },
  faqs: [{ question: '', answer: '' }],
  isFeatured: false,
  isPublished: true,
};

function CourseForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getAllCoursesAdmin().then((courses) => {
      const course = courses.find((c) => c._id === id);
      if (course) {
        setForm({
          ...course,
          whoIsThisFor: course.whoIsThisFor.length ? course.whoIsThisFor : [''],
          whatYouWillLearn: course.whatYouWillLearn.length ? course.whatYouWillLearn : [''],
          curriculum: course.curriculum.length ? course.curriculum : [{ sectionTitle: '', lessons: [''] }],
          faqs: course.faqs.length ? course.faqs : [{ question: '', answer: '' }],
        });
      }
      setLoading(false);
    });
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleInstructorChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, instructor: { ...prev.instructor, [name]: value } }));
  }

  function handleListItemChange(field, index, value) {
    setForm((prev) => {
      const next = [...prev[field]];
      next[index] = value;
      return { ...prev, [field]: next };
    });
  }

  function addListItem(field) {
    setForm((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  }

  function removeListItem(field, index) {
    setForm((prev) => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }));
  }

  function handleSectionChange(index, key, value) {
    setForm((prev) => {
      const next = [...prev.curriculum];
      next[index] = { ...next[index], [key]: value };
      return { ...prev, curriculum: next };
    });
  }

  function handleLessonsChange(index, text) {
    handleSectionChange(index, 'lessons', text.split('\n'));
  }

  function addSection() {
    setForm((prev) => ({ ...prev, curriculum: [...prev.curriculum, { sectionTitle: '', lessons: [''] }] }));
  }

  function removeSection(index) {
    setForm((prev) => ({ ...prev, curriculum: prev.curriculum.filter((_, i) => i !== index) }));
  }

  function handleFaqChange(index, key, value) {
    setForm((prev) => {
      const next = [...prev.faqs];
      next[index] = { ...next[index], [key]: value };
      return { ...prev, faqs: next };
    });
  }

  function addFaq() {
    setForm((prev) => ({ ...prev, faqs: [...prev.faqs, { question: '', answer: '' }] }));
  }

  function removeFaq(index) {
    setForm((prev) => ({ ...prev, faqs: prev.faqs.filter((_, i) => i !== index) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.coverImage?.url) {
      setError('Please upload a cover image');
      return;
    }

    setSubmitting(true);
    setError('');

    const payload = {
      ...form,
      price: Number(form.price),
      whoIsThisFor: form.whoIsThisFor.map((s) => s.trim()).filter(Boolean),
      whatYouWillLearn: form.whatYouWillLearn.map((s) => s.trim()).filter(Boolean),
      curriculum: form.curriculum
        .filter((s) => s.sectionTitle.trim())
        .map((s) => ({ sectionTitle: s.sectionTitle.trim(), lessons: s.lessons.map((l) => l.trim()).filter(Boolean) })),
      faqs: form.faqs.filter((f) => f.question.trim() && f.answer.trim()),
    };

    try {
      if (isEdit) {
        await updateCourse(id, payload);
      } else {
        await createCourse(payload);
      }
      navigate('/admin/courses');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className={formStyles.title}>{isEdit ? 'Edit Course' : 'Add Course'}</h1>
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
          <span className={formStyles.label}>Promo Video URL (optional)</span>
          <input name="promoVideoUrl" value={form.promoVideoUrl} onChange={handleChange} className={formStyles.input} />
        </label>

        <FileUploadField
          label="Course Material (PDF, optional)"
          value={form.materialPdf}
          onChange={(file) => setForm((prev) => ({ ...prev, materialPdf: file }))}
        />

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

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Category</span>
            <input name="category" required value={form.category} onChange={handleChange} className={formStyles.input} />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Level</span>
            <select name="level" value={form.level} onChange={handleChange} className={formStyles.select}>
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={formStyles.row}>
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
          <label className={formStyles.field}>
            <span className={formStyles.label}>Duration</span>
            <input
              name="duration"
              required
              placeholder="e.g. 6 hours"
              value={form.duration}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
        </div>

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
        </div>

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Sales Platform</span>
            <input
              name="salesPlatform"
              required
              placeholder="Udemy, Gumroad, Lemon Squeezy..."
              value={form.salesPlatform}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>External Purchase URL</span>
            <input
              name="externalUrl"
              required
              value={form.externalUrl}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
        </div>

        <div className={formStyles.field}>
          <span className={formStyles.label}>Who This Course Is For (one per line)</span>
          {form.whoIsThisFor.map((item, index) => (
            <div key={index} className={formStyles.repeatRow}>
              <input
                value={item}
                onChange={(e) => handleListItemChange('whoIsThisFor', index, e.target.value)}
                className={formStyles.input}
              />
              <button type="button" className={formStyles.removeBtn} onClick={() => removeListItem('whoIsThisFor', index)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={formStyles.addBtn} onClick={() => addListItem('whoIsThisFor')}>
            + Add line
          </button>
        </div>

        <div className={formStyles.field}>
          <span className={formStyles.label}>What Students Will Learn (one per line)</span>
          {form.whatYouWillLearn.map((item, index) => (
            <div key={index} className={formStyles.repeatRow}>
              <input
                value={item}
                onChange={(e) => handleListItemChange('whatYouWillLearn', index, e.target.value)}
                className={formStyles.input}
              />
              <button
                type="button"
                className={formStyles.removeBtn}
                onClick={() => removeListItem('whatYouWillLearn', index)}
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={formStyles.addBtn} onClick={() => addListItem('whatYouWillLearn')}>
            + Add line
          </button>
        </div>

        <div className={formStyles.field}>
          <span className={formStyles.label}>Curriculum</span>
          {form.curriculum.map((section, index) => (
            <div key={index} className={formStyles.repeatBlock}>
              <div className={formStyles.repeatRow}>
                <input
                  placeholder="Section title"
                  value={section.sectionTitle}
                  onChange={(e) => handleSectionChange(index, 'sectionTitle', e.target.value)}
                  className={formStyles.input}
                />
                <button type="button" className={formStyles.removeBtn} onClick={() => removeSection(index)}>
                  Remove Section
                </button>
              </div>
              <textarea
                placeholder="Lessons (one per line)"
                rows={3}
                value={section.lessons.join('\n')}
                onChange={(e) => handleLessonsChange(index, e.target.value)}
                className={formStyles.textarea}
              />
            </div>
          ))}
          <button type="button" className={formStyles.addBtn} onClick={addSection}>
            + Add section
          </button>
        </div>

        <div className={formStyles.repeatBlock}>
          <span className={formStyles.label}>Instructor</span>
          <input
            name="name"
            placeholder="Name"
            value={form.instructor.name}
            onChange={handleInstructorChange}
            className={formStyles.input}
          />
          <input
            name="image"
            placeholder="Image URL"
            value={form.instructor.image}
            onChange={handleInstructorChange}
            className={formStyles.input}
          />
          <textarea
            name="bio"
            placeholder="Short bio"
            rows={2}
            value={form.instructor.bio}
            onChange={handleInstructorChange}
            className={formStyles.textarea}
          />
        </div>

        <div className={formStyles.field}>
          <span className={formStyles.label}>Frequently Asked Questions</span>
          {form.faqs.map((faq, index) => (
            <div key={index} className={formStyles.repeatBlock}>
              <input
                placeholder="Question"
                value={faq.question}
                onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                className={formStyles.input}
              />
              <textarea
                placeholder="Answer"
                rows={2}
                value={faq.answer}
                onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                className={formStyles.textarea}
              />
              <button type="button" className={formStyles.removeBtn} onClick={() => removeFaq(index)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={formStyles.addBtn} onClick={addFaq}>
            + Add question
          </button>
        </div>

        <div className={formStyles.row}>
          <label className={`${formStyles.field} ${formStyles.checkboxField}`}>
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
            <span className={formStyles.label}>Featured on homepage</span>
          </label>
          <label className={`${formStyles.field} ${formStyles.checkboxField}`}>
            <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} />
            <span className={formStyles.label}>Published</span>
          </label>
        </div>

        {error && <p className={formStyles.error}>{error}</p>}

        <div className={formStyles.actions}>
          <Button type="submit" variant="accent" size="md" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save'}
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={() => navigate('/admin/courses')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CourseForm;
