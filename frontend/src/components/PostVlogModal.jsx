import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

export default function PostVlogModal({ isOpen, onClose, onSaved, editingVlog = null }) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        imageUrl: "",
        tags: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editingVlog) {
            setFormData({
                title: editingVlog.title || "",
                description: editingVlog.description || "",
                imageUrl: editingVlog.imageUrl || "",
                tags: Array.isArray(editingVlog.tags) ? editingVlog.tags.join(", ") : "",
            });
        } else {
            setFormData({ title: "", description: "", imageUrl: "", tags: "" });
        }
        setError("");
        setSuccess("");
    }, [editingVlog, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        const payload = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            imageUrl: formData.imageUrl.trim(),
            tags: formData.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
        };

        try {
            const savedVlog = editingVlog
                ? await apiRequest(`/vlogs/${editingVlog._id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                })
                : await apiRequest("/vlogs", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });

            setSuccess(editingVlog ? "Vlog updated successfully!" : "Vlog posted successfully!");
            onSaved(savedVlog, Boolean(editingVlog));

            setTimeout(() => {
                onClose();
            }, 900);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{editingVlog ? "Edit Vlog" : "Post a Vlog"}</h2>
                    <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
                        &times;
                    </button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="vlog-title">Vlog Name</label>
                        <input
                            id="vlog-title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Found 50 lei on campus"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="vlog-description">Description</label>
                        <textarea
                            id="vlog-description"
                            name="description"
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Tell the story of your sidequest..."
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="vlog-image">Thumbnail Image URL (optional)</label>
                        <input
                            id="vlog-image"
                            name="imageUrl"
                            type="url"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/thumbnail.jpg"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="vlog-tags">Tags (comma separated)</label>
                        <input
                            id="vlog-tags"
                            name="tags"
                            type="text"
                            value={formData.tags}
                            onChange={handleChange}
                            placeholder="Travel, Gaming, Sidequest"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                        {loading ? "Saving..." : editingVlog ? "Save Changes" : "Post vlog"}
                    </button>
                </form>
            </div>
        </div>
    );
}