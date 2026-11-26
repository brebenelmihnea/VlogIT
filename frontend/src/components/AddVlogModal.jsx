import { useRef, useState } from 'react';
import { useApp } from '../context/useApp';
import { CloseIcon, UploadIcon } from './Icons';

export function AddVlogModal({ onClose }) {
  const { createVlog } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('IT, Sidequest');
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoName, setVideoName] = useState('');
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnail, setThumbnail] = useState('');
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const videoInputRef = useRef(null);
  const thumbInputRef = useRef(null);

  const handleVideoFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('Te rugăm să selectezi un fișier video valid.');
      return;
    }
    setError('');
    setVideoFile(file);
    setVideoName(file.name);
    setVideoUrl(URL.createObjectURL(file));
  };

  const handleThumbFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Te rugăm să selectezi o imagine validă (PNG/JPG/WEBP).');
      return;
    }
    setError('');
    setThumbnailFile(file);
    const reader = new FileReader();
    reader.onload = () => setThumbnail(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    if (file.type.startsWith('video/')) {
      handleVideoFile(file);
    } else if (file.type.startsWith('image/')) {
      handleThumbFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !description.trim()) {
      setError('Te rugăm să completezi numele vlog-ului și descrierea.');
      return;
    }
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setSubmitting(true);
    const res = await createVlog({
      title,
      description,
      tags,
      videoFile,
      thumbnailFile,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className="split-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Post a vlog"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Închide modal"
        >
          <CloseIcon size={28} color="#FFFFFF" />
        </button>

        <div
          className={`split-modal__media ${dragging ? 'is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt="Placeholder preview"
              className="split-modal__preview-img"
            />
          ) : videoUrl ? (
            <video src={videoUrl} className="split-modal__preview-img" muted />
          ) : null}

          <div className="split-modal__upload-controls">
            <button
              type="button"
              className="btn-upload-outline"
              onClick={() => videoInputRef.current?.click()}
            >
              <UploadIcon size={22} />
              <span>{videoName ? 'Schimbă video' : 'Upload video'}</span>
            </button>
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={(e) => handleVideoFile(e.target.files?.[0])}
            />

            <button
              type="button"
              className="btn-upload-outline btn-upload-outline--sm"
              onClick={() => thumbInputRef.current?.click()}
            >
              <UploadIcon size={18} />
              <span>
                {thumbnail ? 'Schimbă imaginea' : 'Upload placeholder image'}
              </span>
            </button>
            <input
              ref={thumbInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleThumbFile(e.target.files?.[0])}
            />

            <p className="split-modal__drop-hint">
              {videoName
                ? `Video încărcat: ${videoName}`
                : 'sau trage (drag & drop) un video / o imagine aici'}
            </p>
          </div>
        </div>

        <form className="split-modal__form" onSubmit={handleSubmit} noValidate>
          <label className="modal-field">
            <span>Video name:</span>
            <input
              type="text"
              placeholder="ex: SIDEQUEST IN REGIE #4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Description:</span>
            <textarea
              rows={3}
              placeholder="Povestește întâmplarea random..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Tags:</span>
            <input
              type="text"
              placeholder="IT, Workshop, Sidequest (separate prin virgulă)"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn-modal-dark" disabled={submitting}>
            {submitting ? 'Se postează...' : 'Post vlog'}
          </button>
        </form>
      </section>
    </div>
  );
}
