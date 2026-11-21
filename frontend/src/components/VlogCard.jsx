import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function VlogCard({ vlog, rank = null, onToggleLike, onAdminDelete }) {
    const { user, isAuthenticated } = useAuth();
    const currentUserId = user?.id || user?._id;

    const isLiked =
        Boolean(currentUserId) &&
        Array.isArray(vlog.likes) &&
        vlog.likes.some((id) => String(id) === String(currentUserId));

    const isAdmin = user?.role === "admin";

    return (
        <article className={`vlog-card ${rank ? "leaderboard-card" : ""}`}>
            {rank && <span className="rank-badge">#{rank}</span>}

            {vlog.imageUrl && (
                <Link to={`/vlogs/${vlog._id}`}>
                    <img src={vlog.imageUrl} alt={vlog.title} className="vlog-thumbnail" />
                </Link>
            )}

            <div className="vlog-card-body">
                <Link to={`/vlogs/${vlog._id}`} className="vlog-title-link">
                    <h4>{vlog.title}</h4>
                </Link>

                <p className="vlog-creator">
                    by {vlog.creator?.name || "Unknown"}
                </p>

                <p className="vlog-description">{vlog.description}</p>

                {vlog.tags?.length > 0 && (
                    <div className="tag-list">
                        {vlog.tags.map((tag) => (
                            <span key={tag} className="tag-pill">{tag}</span>
                        ))}
                    </div>
                )}

                <div className="vlog-footer">
                    <button
                        type="button"
                        onClick={() => onToggleLike(vlog._id)}
                        className={`like-btn ${isLiked ? "liked" : ""}`}
                        title={isAuthenticated ? "Toggle like" : "Log in to like vlogs"}
                    >
                        <span>{isLiked ? "❤️" : "🤍"}</span>
                        <span>{vlog.likesCount ?? 0}</span>
                    </button>

                    <span className="vlog-views">👁️ {vlog.views ?? 0}</span>

                    {isAdmin && onAdminDelete && (
                        <button
                            type="button"
                            onClick={() => onAdminDelete(vlog._id)}
                            className="btn btn-danger btn-sm"
                        >
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}