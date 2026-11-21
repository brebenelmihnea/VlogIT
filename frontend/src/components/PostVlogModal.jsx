import { useState, useEffect, useRef } from "react";
import { apiRequest } from "../services/api";

export default function PostVlogModal({ isOpen, onClose, onSaved, editingVlog = null }) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingVlog) {
      setFormData({
        title: editingVlog.title || "",
        description: editingVlog.description || "",
        tags: Array.isArray(editingVlog.tags) ? editingVlog.tags.join(", ") : "",
      });
      setPreviewUrl(editingVlog.imageUrl || "");
    } else {
      setFormData({ title: "", description: "", tags: "" });
      setPreviewUrl("");
    }
    setImageFile(null);
    setError("");
    setSuccess("");
  }, [editingVlog, isOpen]);

  // Revoke local blob URLs on change/unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileSelection = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPEG, PNG, WEBP, GIF).");
      return;
    }
    setError("");
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelection(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const tagsArray = formData.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = new FormData();
    payload.append("title", formData.title.trim());
    payload.append("description", formData.description.trim());
    payload.append("tags", JSON.stringify(tagsArray));

    if (imageFile) {
      payload.append("image", imageFile);
    } else if (!previewUrl && editingVlog) {
      // User explicitly removed the existing image while editing
      payload.append("imageUrl", "");
    }

    try {
      const savedVlog = editingVlog
        ? await apiRequest(`/vlogs/${editingVlog._id}`, {
            method: "PUT",
            body: payload,
          })
        : await apiRequest("/vlogs", {
            method: "POST",
            body: payload,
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
            <label>Placeholder Image</label>
            <div
              className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                hidden
                onChange={(e) => handleFileSelection(e.target.files?.[0])}
              />

              {previewUrl ? (
                <div className="upload-preview-wrapper">
                  <img src={previewUrl} alt="Preview" className="upload-preview" />
                  <button
                    type="button"
                    className="btn btn-danger btn-sm upload-remove-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveImage();
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <p><strong>Upload placeholder image</strong></p>
                  <p className="muted-text">Click to browse or drag &amp; drop (JPEG, PNG, WEBP, GIF — max 5 MB)</p>
                </div>
              )}
            </div>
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
            {loading ? "Uploading..." : editingVlog ? "Save Changes" : "Post vlog"}
          </button>
        </form>
      </div>
    </div>
  );
}