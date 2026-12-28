import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CloseIcon, FileIcon, UploadIcon } from './Icons';

const MAX_FILES = 4;
const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readSmallPreview(file) {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

export default function FileUploader({ files, onChange }) {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFiles = async (fileList) => {
    setUploadError('');
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    if (files.length + incoming.length > MAX_FILES) {
      setUploadError(t('uploads.tooMany'));
      return;
    }

    const processed = [];
    for (const f of incoming) {
      if (!ACCEPTED.includes(f.type)) continue;
      if (f.size > MAX_BYTES) {
        setUploadError(t('uploads.tooLarge'));
        continue;
      }
      const preview = await readSmallPreview(f);
      processed.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: f.name,
        size: f.size,
        type: f.type,
        preview: preview && preview.length < 350000 ? preview : null
      });
    }

    if (processed.length) {
      onChange([...files, ...processed]);
    }
  };

  const removeFile = (id) => {
    onChange(files.filter((f) => f.id !== id));
  };

  return (
    <div className="field field--full">
      <label>{t('uploads.label')}</label>
      <div
        className={`upload-dropzone ${dragging ? 'is-dragging' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          hidden
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <div className="upload-dropzone__icon">
          <UploadIcon size={22} />
        </div>
        <div className="upload-dropzone__title">{t('uploads.dropTitle')}</div>
        <div className="upload-dropzone__hint">{t('uploads.dropHint')}</div>
      </div>

      {uploadError && <div className="form-error" style={{ marginTop: 8, marginBottom: 0 }}>{uploadError}</div>}

      {files.length > 0 && (
        <ul className="upload-list">
          {files.map((f) => (
            <li key={f.id} className="upload-item">
              {f.preview ? (
                <img src={f.preview} alt={f.name} className="upload-item__thumb" />
              ) : (
                <span className="upload-item__fileicon"><FileIcon size={18} /></span>
              )}
              <div className="upload-item__meta">
                <div className="upload-item__name">{f.name}</div>
                <div className="upload-item__size">{formatSize(f.size)}</div>
              </div>
              <button
                type="button"
                className="upload-item__remove"
                onClick={() => removeFile(f.id)}
                aria-label={`${t('uploads.remove')} ${f.name}`}
              >
                <CloseIcon size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
