import { useState } from 'react';
import { useApp } from '../context/useApp';
import { CloseIcon, HeartIcon, PlayIcon } from './Icons';

export function VlogDetailModal({ vlogId, onClose }) {
  const {
    vlogs,
    isVlogLiked,
    toggleLike,
    addComment,
    canManageVlog,
    deleteVlog,
  } = useApp();

  const [commentText, setCommentText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  const vlog = vlogs.find((v) => v.id === vlogId);
  if (!vlog) return null;

  const liked = isVlogLiked(vlog);
  const comments = vlog.comments || [];

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const res = await addComment(vlog.id, commentText);
    if (res.ok) {
      setCommentText('');
    }
  };

  const handleDelete = async () => {
    const res = await deleteVlog(vlog.id);
    if (res.ok) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <article
        className="vlog-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-label={vlog.title}
      >
        <button
          type="button"
          className="modal-close modal-close--detail"
          onClick={onClose}
          aria-label="Închide vlog"
        >
          <CloseIcon size={28} color="#FFFFFF" />
        </button>

        <div className="vlog-detail__player">
          {vlog.videoUrl && isPlaying ? (
            <video
              src={vlog.videoUrl}
              controls
              autoPlay
              className="vlog-detail__video"
            />
          ) : (
            <div
              className="vlog-detail__poster"
              onClick={() => setIsPlaying((p) => !p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setIsPlaying((p) => !p)}
            >
              {vlog.thumbnail ? (
                <img src={vlog.thumbnail} alt={vlog.title} />
              ) : (
                <div className="vlog-thumb__placeholder" />
              )}

              {!isPlaying ? (
                <span className="vlog-detail__play-btn">
                  <PlayIcon size={110} />
                </span>
              ) : (
                <div className="vlog-detail__simulated-player">
                  <span className="rec-dot" />
                  <span>Redare vlog: {vlog.title}</span>
                  <small>(Click pentru pauză)</small>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="vlog-detail__header">
          <h2 className="vlog-detail__title">{vlog.title}</h2>

          <button
            type="button"
            className={`like-btn like-btn--lg ${liked ? 'like-btn--liked' : ''}`}
            onClick={() => toggleLike(vlog.id)}
            aria-label={liked ? 'Scoate like' : 'Dă like'}
          >
            <HeartIcon size={44} filled={liked} />
            <span>{vlog.likes}</span>
          </button>
        </div>

        <div className="vlog-detail__meta">
          <span>{vlog.views} views</span>
          <span>{vlog.timeAgo || 'Recent'}</span>
          <span>Creator: {vlog.creatorName}</span>
          <div className="vlog-detail__tags">
            <span>Tags:</span>
            {(vlog.tags || []).map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
          {canManageVlog(vlog) && (
            <button
              type="button"
              className="btn-delete-inline"
              onClick={handleDelete}
            >
              Delete video
            </button>
          )}
        </div>

        <p className="vlog-detail__description">{vlog.description}</p>

        <div className="vlog-detail__comments">
          <h3>
            {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
          </h3>

          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              placeholder="Leave a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              aria-label="Leave a comment"
            />
            <button type="submit" className="btn-gray btn-gray--sm">
              Post
            </button>
          </form>

          {comments.length > 0 && (
            <ul className="comments-list">
              {comments.map((c) => (
                <li key={c.id} className="comment-item">
                  <div className="comment-item__top">
                    <strong>{c.author}</strong>
                    <span>{c.createdAt}</span>
                  </div>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </div>
  );
}
