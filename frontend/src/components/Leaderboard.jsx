import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RANK_META = {
    1: { label: "👑 #1", className: "podium-first" },
    2: { label: "🥈 #2", className: "podium-second" },
    3: { label: "🥉 #3", className: "podium-third" },
};

export default function Leaderboard({ vlogs, loading, onToggleLike }) {
    const { user, isAuthenticated } = useAuth();
    const currentUserId = user?.id || user?._id;

    return (
        <section className="leaderboard-section">
            <div className="leaderboard-header">
                <h1 className="section-title">👑 THE BEST VLOGS</h1>
                <p className="muted-text">Top voted vlogs in the IT Vlogger contest</p>
            </div>

            {loading ? (
                <p className="muted-text">Loading leaderboard...</p>
            ) : vlogs.length === 0 ? (
                <p className="muted-text">No vlogs posted yet. Be the first to claim #1!</p>
            ) : (
                <div className="leaderboard-podium">
                    {vlogs.map((vlog, index) => {
                        const rank = index + 1;
                        const meta = RANK_META[rank] || { label: `#${rank}`, className: "" };
                        const isLiked =
                            Boolean(currentUserId) &&
                            Array.isArray(vlog.likes) &&
                            vlog.likes.some((id) => String(id) === String(currentUserId));

                        return (
                            <article key={vlog._id} className={`podium-card ${meta.className}`}>
                                <div className="podium-rank">{meta.label}</div>

                                {vlog.imageUrl && (
                                    <Link to={`/vlogs/${vlog._id}`}>
                                        <img
                                            src={vlog.imageUrl}
                                            alt={vlog.title}
                                            className="podium-thumbnail"
                                        />
                                    </Link>
                                )}

                                <div className="podium-body">
                                    <Link to={`/vlogs/${vlog._id}`} className="vlog-title-link">
                                        <h3>{vlog.title}</h3>
                                    </Link>
                                    <p className="vlog-creator">by {vlog.creator?.name || "Unknown"}</p>
                                    <p className="vlog-description">{vlog.description}</p>

                                    <div className="vlog-footer">
                                        <button
                                            type="button"
                                            onClick={() => onToggleLike(vlog._id)}
                                            className={`like-btn ${isLiked ? "liked" : ""}`}
                                            title={isAuthenticated ? "Toggle like" : "Log in to vote"}
                                        >
                                            <span>{isLiked ? "❤️" : "🤍"}</span>
                                            <span>{vlog.likesCount ?? 0}</span>
                                        </button>
                                        <span className="vlog-views">👁️ {vlog.views ?? 0}</span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}