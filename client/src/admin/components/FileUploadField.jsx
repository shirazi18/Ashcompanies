import { useState } from 'react';
import { uploadImage as uploadFile } from '../../api/uploads';
import styles from './ImageUploadField.module.css';

// value/onChange shape: { url, publicId, filename }
function FileUploadField({ label, value, onChange, accept = 'application/pdf' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const result = await uploadFile(file);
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
      {value?.url && (
        <a href={value.url} target="_blank" rel="noreferrer" className={styles.fileLink}>
          {value.filename || 'View uploaded file'}
        </a>
      )}
      <input type="file" accept={accept} onChange={handleFileChange} disabled={uploading} className={styles.input} />
      {uploading && <span className={styles.status}>Uploading…</span>}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default FileUploadField;
