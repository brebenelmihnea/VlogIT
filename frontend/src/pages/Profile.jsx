import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import PostVlogModal from "../components/PostVlogModal";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [vlogs, setVlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVlog, setEditingVlog] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await apiRequest("/users/me");
                setProfile(data.user);
                setVlogs(data.vlogs);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleOpenCreate = () => {
        setEditingVlog(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (vlog) => {
        setEditingVlog(vlog);
        setIsModalOpen(true);
    };

    const handleSaved = (savedVlog, isEdit) => {
        if (isEdit) {
            setVlogs((prev) => prev.map((v) => (v._id === savedVlog._id ? savedVlog : v)));
        } else {
            setVlogs((prev) => [savedVlog, ...prev]);
        }
    };

    const handleDelete = async (vlogId) => {
        if (!window.confirm("Delete this vlog permanently?")) return;

        try {
            await apiRequest(`/vlogs/${vlogId}`, { method: "DELETE" });
            setVlogs((prev) => prev.filter((v) => v._id !== vlogId));
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="container"><p>Loading profile...</p></div>;

    return (
        <div className="container">
            {error && <div className="alert alert-error">{error}</div>}

            {/* Top Section: Account Card (left) + Post a Vlog button (right) */}
            <section className="profile-header">
                {profile && (
                    <div className="profile-card">
                        <h2>{profile.name}</h2>
                        <p><strong>Email:</strong> {profile.email}</p>
                        <p><strong>Phone:</strong> {profile.phone}</p>
                    </div>
                )}

                <div className="profile-actions">
                    <button onClick={handleOpenCreate} className="btn btn-primary">
                        + Post a vlog
                    </button>
                </div>
            </section>

            {/* Bottom Section: User's Posted Vlogs (Grid on desktop / Gallery on mobile) */}
            <section className="profile-vlogs">
                <h3>My Vlogs ({vlogs.length})</h3>

                {vlogs.length === 0 ? (
                    <p className="muted-text">You haven&apos;t posted any vlogs yet.</p>
                ) : (
                    <div className="vlogs-grid">
                        {vlogs.map((vlog) => (
                            <article key={vlog._id} className="vlog-card">
                                {vlog.imageUrl && (
                                    <img src={vlog.imageUrl} alt={vlog.title} className="vlog-thumbnail" />
                                )}

                                <div className="vlog-card-body">
                                    <h4>{vlog.title}</h4>
                                    <p className="vlog-description">{vlog.description}</p>

                                    {vlog.tags?.length > 0 && (
                                        <div className="tag-list">
                                            {vlog.tags.map((tag) => (
                                                <span key={tag} className="tag-pill">{tag}</span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="vlog-meta">
                                        <span>❤️ {vlog.likesCount} likes</span>
                                        <span>👁️ {vlog.views} views</span>
                                    </div>

                                    <div className="vlog-card-actions">
                                        <button onClick={() => handleOpenEdit(vlog)} className="btn btn-outline btn-sm">
                                            Edit
                                        </button>
                                        <button onClick={() => handleDelete(vlog._id)} className="btn btn-danger btn-sm">
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <PostVlogModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSaved={handleSaved}
                editingVlog={editingVlog}
            />
        </div>
    );
}