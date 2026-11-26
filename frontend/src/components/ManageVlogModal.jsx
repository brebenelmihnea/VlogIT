import { useState } from 'react';
import { useApp } from '../context/useApp';
import { CloseIcon, PlayIcon } from './Icons';

export function ManageVlogModal({ vlog, onClose, onPreview }) {
  const { updateVlog, deleteVlog } = useApp();
  const [title, setTitle] = useState(vlog?.title || '');
  const [description, setDescription] = useState(vlog?.description || '');
  const [tagsInput, setTagsInput] = useState((vlog?.tags || []).join(', '));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!vlog) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !description.trim()) {
      setError('Numele și descrierea nu pot fi goale.');
      return;
    }
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    setSubmitting(true);
    const res = await updateVlog(vlog.id, {
      title: title.trim(),
      description: description.trim(),
      tags: tags.length ? tags : ['IT'],
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onClose();
  };

  const handleDelete = async () => {
    setSubmitting(true);
    const res = await deleteVlog(vlog.id);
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
        className="split-modal split-modal--manage"
        role="dialog"
        aria-modal="true"
        aria-label="Gestionează vlog"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Închide"
        >
          <CloseIcon size={28} color="#FFFFFF" />
        </button>

        <div
          className="split-modal__media split-modal__media--clickable"
          onClick={() => {
            onClose();
            onPreview(vlog);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onClose();
              onPreview(vlog);
            }
          }}
        >
          {vlog.thumbnail && (
            <img
              src={vlog.thumbnail}
              alt={vlog.title}
              className="split-modal__preview-img"
            />
          )}
          <span className="vlog-thumb__play">
            <PlayIcon size={58} />
          </span>
        </div>

        <form className="split-modal__form" onSubmit={handleSave} noValidate>
          <label className="modal-field">
            <span>Video name:</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Description:</span>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <label className="modal-field">
            <span>Tags:</span>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="NONE"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="split-modal__btn-row">
            <button type="submit" className="btn-gray btn-modal-save" disabled={submitting}>
              {submitting ? 'Se salvează...' : 'Save changes'}
            </button>
            <button
              type="button"
              className="btn-modal-dark btn-modal-delete"
              onClick={handleDelete}
              disabled={submitting}
            >
              Delete video
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
