import { useRef, useState } from 'react';
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';

// onChange receives { file, preview } (preview is a data URL) or null when cleared.
export default function ImageUpload({ onChange, label = 'Drag & drop a component photo, or click to browse' }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [fileMeta, setFileMeta] = useState(null);
  const [dragging, setDragging] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      setFileMeta({ name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)) });
      onChange({ file, preview: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleFile = (e) => {
    processFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const clear = () => {
    setPreview('');
    setFileMeta(null);
    if (inputRef.current) inputRef.current.value = '';
    onChange(null);
  };

  return (
    <div className="upload">
      {preview ? (
        <div className="upload-preview">
          <div className="upload-preview-left">
            <img src={preview} alt="Selected part" />
            <div>
              <strong>{fileMeta?.name || 'Selected image'}</strong>
              <div className="text-xs muted">{fileMeta ? `${fileMeta.sizeKb} KB` : 'Ready'}</div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={clear}>
            <Trash2 size={14} /> Remove
          </button>
        </div>
      ) : (
        <label
          className={`upload-drop ${dragging ? 'dragover' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <UploadCloud size={28} color="#2563eb" />
          <strong>{label}</strong>
          <small className="muted">Supports PNG, JPG, WEBP · Clear close-up works best</small>
          <span className="btn btn-soft btn-sm mt-1">
            <ImagePlus size={14} /> Choose Image
          </span>
          <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} hidden />
        </label>
      )}
    </div>
  );
}
