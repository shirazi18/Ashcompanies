import { useState } from 'react';
import { uploadImage } from '../../api/uploads';
import styles from './ImageUploadField.module.css';

// value/onChange shape: { url, publicId }
function ImageUploadField({ label, value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const result = await uploadImage(file);
      onChange(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={styles.field}>
      <span className={styles.label}>{label}</span>
      {value?.url && <img src={value.url} alt="" className={styles.preview} />}
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} className={styles.input} />
      {uploading && <span className={styles.status}>Uploading…</span>}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default ImageUploadField;
