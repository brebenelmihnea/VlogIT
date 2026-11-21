import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function VlogDetail() {
    const { id } = useParams();
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [vlog, setVlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVlog = async () => {
            try {
                const data = await apiRequest(`/vlogs/${id}`);
                setVlog(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchVlog();
    }, [id]);

    const handleToggleLike = async () => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        try {
            const updated = await apiRequest(`/vlogs/${id}/like`, { method: "PATCH" });
            setVlog((prev) => ({
                ...prev,
                likesCount: updated.likesCount,
                likes: updated.likes,
            }));
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="container"><p>Loading vlog...</p></div>;
    if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
    if (!vlog) return null;

    const currentUserId = user?.id || user?._id;
    const isLiked =
        Boolean(currentUserId) &&
        Array.isArray(vlog.likes) &&
        vlog.likes.some((uid) => String(uid) === String(currentUserId));

    return (
        <div className="container">
            <Link to="/vlogs" className="back-link">&larr; Back to Vlogs</Link>

            <article className="vlog-detail-card">
                {vlog.imageUrl && (
                    <img src={vlog.imageUrl} alt={vlog.title} className="vlog-detail-image" />
                )}

                <div className="vlog-detail-body">
                    <h1>{vlog.title}</h1>
                    <p className="vlog-creator">Posted by {vlog.creator?.name || "Unknown"}</p>
                    <p className="vlog-detail-description">{vlog.description}</p>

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
                            onClick={handleToggleLike}
                            className={`like-btn ${isLiked ? "liked" : ""}`}
                        >
                            <span>{isLiked ? "❤️" : "🤍"}</span>
                            <span>{vlog.likesCount ?? 0} likes</span>
                        </button>
                        <span className="vlog-views">👁️ {vlog.views ?? 0} views</span>
                    </div>
                </div>
            </article>
        </div>
    );
}