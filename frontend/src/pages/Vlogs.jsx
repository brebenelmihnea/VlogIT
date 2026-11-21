import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Leaderboard from "../components/Leaderboard";
import VlogCard from "../components/VlogCard";
import FilterMenu from "../components/FilterMenu";

export default function Vlogs() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [leaderboard, setLeaderboard] = useState([]);
    const [leaderboardLoading, setLeaderboardLoading] = useState(true);
    const [vlogs, setVlogs] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchLeaderboard = useCallback(async () => {
        try {
            const data = await apiRequest("/vlogs/leaderboard");
            setLeaderboard(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLeaderboardLoading(false);
        }
    }, []);

    const fetchVlogs = useCallback(async (tags) => {
        setLoading(true);
        setError("");
        try {
            const query =
                tags.length > 0
                    ? `?tags=${encodeURIComponent(tags.join(","))}`
                    : "";
            const data = await apiRequest(`/vlogs${query}`);
            setVlogs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLeaderboard();
    }, [fetchLeaderboard]);

    useEffect(() => {
        fetchVlogs(selectedTags);
    }, [selectedTags, fetchVlogs]);

    const handleToggleTag = (tagName) => {
        setSelectedTags((prev) =>
            prev.includes(tagName)
                ? prev.filter((t) => t !== tagName)
                : [...prev, tagName]
        );
    };

    const handleClearFilters = () => {
        setSelectedTags([]);
    };

    const handleToggleLike = async (vlogId) => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        try {
            const updated = await apiRequest(`/vlogs/${vlogId}/like`, {
                method: "PATCH",
            });

            setVlogs((prev) =>
                prev.map((v) =>
                    v._id === vlogId
                        ? { ...v, likesCount: updated.likesCount, likes: updated.likes }
                        : v
                )
            );

            await fetchLeaderboard();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleAdminDelete = async (vlogId) => {
        if (!window.confirm("Delete this vlog as admin?")) return;

        try {
            await apiRequest(`/vlogs/${vlogId}`, { method: "DELETE" });
            setVlogs((prev) => prev.filter((v) => v._id !== vlogId));
            await fetchLeaderboard();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container">
            {error && <div className="alert alert-error">{error}</div>}

            {/* Section 1: THE BEST VLOGS (Leaderboard) */}
            <Leaderboard
                vlogs={leaderboard}
                loading={leaderboardLoading}
                onToggleLike={handleToggleLike}
            />

            <hr className="section-divider" />

            {/* Section 2: IT Vlogs (Full Feed + Tag Filter) */}
            <section className="vlogs-section">
                <div className="feed-header">
                    <h2 className="section-title">IT Vlogs</h2>
                    <FilterMenu
                        selectedTags={selectedTags}
                        onToggleTag={handleToggleTag}
                        onClearFilters={handleClearFilters}
                    />
                </div>

                {loading ? (
                    <p className="muted-text">Loading vlogs...</p>
                ) : vlogs.length === 0 ? (
                    <p className="muted-text">No vlogs match the selected filters.</p>
                ) : (
                    <div className="vlogs-grid">
                        {vlogs.map((vlog) => (
                            <VlogCard
                                key={vlog._id}
                                vlog={vlog}
                                onToggleLike={handleToggleLike}
                                onAdminDelete={handleAdminDelete}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}