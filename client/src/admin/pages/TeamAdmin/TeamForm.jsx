import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import ImageUploadField from '../../components/ImageUploadField';
import { getTeam, createTeamMember, updateTeamMember } from '../../../api/team';
import formStyles from '../../components/AdminForm.module.css';

const emptyForm = {
  fullName: '',
  role: '',
  bio: '',
  profileImage: null,
  instagramUrl: '',
  linkedinUrl: '',
  youtubeOrTiktokUrl: '',
  order: 0,
};

function TeamForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getTeam().then((team) => {
      const member = team.find((m) => m._id === id);
      if (member) setForm(member);
      setLoading(false);
    });
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: name === 'order' ? Number(value) : value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.profileImage?.url) {
      setError('Please upload a profile image');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      if (isEdit) {
        await updateTeamMember(id, form);
      } else {
        await createTeamMember(form);
      }
      navigate('/admin/team');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className={formStyles.title}>{isEdit ? 'Edit Team Member' : 'Add Team Member'}</h1>
      <form className={formStyles.form} onSubmit={handleSubmit}>
        <ImageUploadField
          label="Profile Image"
          value={form.profileImage}
          onChange={(img) => setForm((prev) => ({ ...prev, profileImage: img }))}
        />

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Full Name</span>
            <input name="fullName" required value={form.fullName} onChange={handleChange} className={formStyles.input} />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Role</span>
            <input name="role" required value={form.role} onChange={handleChange} className={formStyles.input} />
          </label>
        </div>

        <label className={formStyles.field}>
          <span className={formStyles.label}>Bio</span>
          <textarea name="bio" rows={4} required value={form.bio} onChange={handleChange} className={formStyles.textarea} />
        </label>

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Instagram URL</span>
            <input name="instagramUrl" value={form.instagramUrl} onChange={handleChange} className={formStyles.input} />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>LinkedIn URL</span>
            <input name="linkedinUrl" value={form.linkedinUrl} onChange={handleChange} className={formStyles.input} />
          </label>
        </div>

        <div className={formStyles.row}>
          <label className={formStyles.field}>
            <span className={formStyles.label}>YouTube / TikTok URL</span>
            <input
              name="youtubeOrTiktokUrl"
              value={form.youtubeOrTiktokUrl}
              onChange={handleChange}
              className={formStyles.input}
            />
          </label>
          <label className={formStyles.field}>
            <span className={formStyles.label}>Display Order</span>
            <input type="number" name="order" value={form.order} onChange={handleChange} className={formStyles.input} />
          </label>
        </div>

        {error && <p className={formStyles.error}>{error}</p>}

        <div className={formStyles.actions}>
          <Button type="submit" variant="accent" size="md" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save'}
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={() => navigate('/admin/team')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

export default TeamForm;
