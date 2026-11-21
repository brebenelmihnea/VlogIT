import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

export default function FilterMenu({ selectedTags, onToggleTag, onClearFilters }) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [availableTags, setAvailableTags] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const fetchTags = async () => {
            setLoading(true);
            try {
                const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
                const data = await apiRequest(`/tags${query}`);
                setAvailableTags(data);
            } catch (err) {
                console.error("Failed to fetch tags:", err.message);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchTags, 200);
        return () => clearTimeout(timer);
    }, [isOpen, search]);

    return (
        <div className="filter-wrapper">
            <div className="filter-bar">
                <button
                    type="button"
                    className={`btn ${isOpen || selectedTags.length > 0 ? "btn-primary" : "btn-outline"}`}
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    Filters {selectedTags.length > 0 ? `(${selectedTags.length})` : ""}
                </button>

                {selectedTags.length > 0 && (
                    <div className="active-filters">
                        {selectedTags.map((tag) => (
                            <button
                                key={tag}
                                type="button"
                                className="active-tag-chip"
                                onClick={() => onToggleTag(tag)}
                                title="Remove filter"
                            >
                                {tag} &times;
                            </button>
                        ))}
                        <button type="button" className="clear-filters-btn" onClick={onClearFilters}>
                            Clear all
                        </button>
                    </div>
                )}
            </div>

            {isOpen && (
                <div className="filter-menu">
                    <input
                        type="text"
                        className="filter-search"
                        placeholder="Search tags..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <div className="filter-tag-list">
                        {loading ? (
                            <p className="muted-text">Loading tags...</p>
                        ) : availableTags.length === 0 ? (
                            <p className="muted-text">No tags found.</p>
                        ) : (
                            availableTags.map((tag) => {
                                const isSelected = selectedTags.includes(tag.name);
                                return (
                                    <label key={tag._id} className={`filter-tag-option ${isSelected ? "selected" : ""}`}>
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={() => onToggleTag(tag.name)}
                                        />
                                        <span>{tag.name}</span>
                                    </label>
                                );
                            })
                        )}
                    </div>

                    <div className="filter-menu-footer">
                        <button type="button" className="btn btn-outline btn-sm" onClick={onClearFilters}>
                            Clear filters
                        </button>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}