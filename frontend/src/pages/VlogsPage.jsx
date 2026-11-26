import { useMemo, useState } from 'react';
import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { FilterMenu } from '../components/FilterMenu';
import {
  SearchIcon,
  FilterIcon,
  PlayIcon,
  HeartIcon,
  DotsVerticalIcon,
} from '../components/Icons';

export function VlogsPage({ onOpenVlog, onManageVlog }) {
  const {
    vlogs,
    allTags,
    isVlogLiked,
    toggleLike,
    canManageVlog,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearTags = () => setSelectedTags([]);

  const filteredVlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vlogs.filter((vlog) => {
      const matchesSearch =
        !q ||
        vlog.title.toLowerCase().includes(q) ||
        vlog.description.toLowerCase().includes(q) ||
        vlog.creatorName.toLowerCase().includes(q) ||
        (vlog.tags || []).some((t) => t.toLowerCase().includes(q));

      const matchesTags =
        selectedTags.length === 0 ||
        (vlog.tags || []).some((t) =>
          selectedTags.some((st) => st.toLowerCase() === t.toLowerCase())
        );

      return matchesSearch && matchesTags;
    });
  }, [vlogs, searchQuery, selectedTags]);

  const mostLiked = useMemo(
    () => [...vlogs].sort((a, b) => b.likes - a.likes).slice(0, 3),
    [vlogs]
  );

  return (
    <div className="page page--vlogs">
      <BackgroundArt variant="feed" />

      <div className="vlogs-search-wrap">
        <div className="vlogs-search">
          <input
            type="text"
            className="vlogs-search__input"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Caută vloguri"
          />
          <span className="vlogs-search__icon">
            <SearchIcon size={28} color="#3F3F3F" />
          </span>
        </div>
      </div>

      <div className="vlogs-layout">
        <section className="vlogs-panel vlogs-panel--feed" aria-label="Vloguri IT">
          <div className="vlogs-panel__header">
            <h1 className="vlogs-panel__title">VLOGURI IT</h1>

            <div className="filter-anchor">
              <button
                type="button"
                className={`btn-gray btn-filter ${
                  selectedTags.length > 0 ? 'btn-filter--active' : ''
                }`}
                onClick={() => setFilterOpen((o) => !o)}
              >
                <FilterIcon size={24} />
                <span>Filters</span>
                {selectedTags.length > 0 && (
                  <span className="btn-filter__badge">{selectedTags.length}</span>
                )}
              </button>

              {filterOpen && (
                <FilterMenu
                  allTags={allTags}
                  selectedTags={selectedTags}
                  onToggleTag={toggleTag}
                  onClearTags={clearTags}
                  onClose={() => setFilterOpen(false)}
                />
              )}
            </div>
          </div>

          {selectedTags.length > 0 && (
            <div className="active-filters-bar">
              <span>Filtre active:</span>
              {selectedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="tag-pill tag-pill--selected"
                  onClick={() => toggleTag(tag)}
                  title="Elimină filtrul"
                >
                  {tag} ×
                </button>
              ))}
              <button
                type="button"
                className="active-filters-bar__clear"
                onClick={clearTags}
              >
                Resetează
              </button>
            </div>
          )}

          {filteredVlogs.length === 0 ? (
            <div className="empty-state">
              <p>
                {vlogs.length === 0
                  ? 'Nu există încă niciun vlog postat.'
                  : 'Nu am găsit niciun vlog pentru filtrele curente.'}
              </p>
              {vlogs.length > 0 && (
                <button
                  type="button"
                  className="btn-gray btn-gray--sm"
                  onClick={() => {
                    setSearchQuery('');
                    clearTags();
                  }}
                >
                  Arată toate vlogurile
                </button>
              )}
            </div>
          ) : (
            <div className="vlogs-grid">
              {filteredVlogs.map((vlog) => {
                const liked = isVlogLiked(vlog);
                return (
                  <article key={vlog.id} className="vlog-card">
                    <div
                      className="vlog-thumb"
                      onClick={() => onOpenVlog(vlog)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenVlog(vlog)}
                    >
                      {vlog.thumbnail ? (
                        <img src={vlog.thumbnail} alt={vlog.title} />
                      ) : (
                        <div className="vlog-thumb__placeholder" />
                      )}
                      <span className="vlog-thumb__play">
                        <PlayIcon size={58} />
                      </span>
                    </div>

                    <div className="vlog-card__top">
                      <h2
                        className="vlog-card__title"
                        onClick={() => onOpenVlog(vlog)}
                      >
                        {vlog.title}
                      </h2>

                      <div className="vlog-card__actions">
                        <button
                          type="button"
                          className={`like-btn ${liked ? 'like-btn--liked' : ''}`}
                          onClick={() => toggleLike(vlog.id)}
                          aria-label={liked ? 'Scoate like' : 'Dă like'}
                        >
                          <HeartIcon size={24} filled={liked} />
                          <span>{vlog.likes}</span>
                        </button>

                        {canManageVlog(vlog) && (
                          <button
                            type="button"
                            className="dots-btn"
                            onClick={() => onManageVlog(vlog)}
                            aria-label="Gestionează vlog"
                            title="Editează / Șterge vlog"
                          >
                            <DotsVerticalIcon size={20} />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="vlog-card__views">
                      <span>{vlog.views} views</span>
                      <span className="vlog-card__creator">• {vlog.creatorName}</span>
                    </div>

                    <div className="vlog-card__tags">
                      <span className="vlog-card__tags-label">Tags:</span>
                      {(vlog.tags || []).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={`tag-pill ${
                            selectedTags.includes(tag) ? 'tag-pill--selected' : ''
                          }`}
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="vlogs-panel vlogs-panel--leaderboard" aria-label="Most Liked Leaderboard">
          <h2 className="vlogs-panel__title vlogs-panel__title--lb">MOST LIKED</h2>

          <div className="leaderboard-list">
            {mostLiked.length === 0 ? (
              <div className="empty-state">
                <p>Nu există încă vloguri în clasament.</p>
              </div>
            ) : (
              mostLiked.map((vlog, index) => {
                const liked = isVlogLiked(vlog);
                return (
                  <article key={vlog.id} className="lb-card">
                    <div
                      className="lb-card__thumb-frame"
                      onClick={() => onOpenVlog(vlog)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenVlog(vlog)}
                    >
                      <span className="lb-card__badge">#{index + 1}</span>
                      {vlog.thumbnail ? (
                        <img src={vlog.thumbnail} alt={vlog.title} />
                      ) : (
                        <div className="vlog-thumb__placeholder" />
                      )}
                      <span className="vlog-thumb__play">
                        <PlayIcon size={58} />
                      </span>
                    </div>

                    <div className="lb-card__top">
                      <h3
                        className="lb-card__title"
                        onClick={() => onOpenVlog(vlog)}
                      >
                        {vlog.title}
                      </h3>

                      <button
                        type="button"
                        className={`like-btn ${liked ? 'like-btn--liked' : ''}`}
                        onClick={() => toggleLike(vlog.id)}
                        aria-label={liked ? 'Scoate like' : 'Dă like'}
                      >
                        <HeartIcon size={22} filled={liked} />
                        <span>{vlog.likes}</span>
                      </button>
                    </div>

                    <div className="vlog-card__views">{vlog.views} views</div>

                    <div className="vlog-card__tags">
                      <span className="vlog-card__tags-label">Tags:</span>
                      {(vlog.tags || []).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={`tag-pill ${
                            selectedTags.includes(tag) ? 'tag-pill--selected' : ''
                          }`}
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
