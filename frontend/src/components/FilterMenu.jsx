import { useState } from 'react';
import { CloseIcon } from './Icons';

export function FilterMenu({
  allTags,
  selectedTags,
  onToggleTag,
  onClearTags,
  onClose,
}) {
  const [tagSearch, setTagSearch] = useState('');

  const filteredTags = allTags.filter((tag) =>
    tag.toLowerCase().includes(tagSearch.trim().toLowerCase())
  );

  return (
    <div className="filter-popover" role="dialog" aria-label="Filter by tags">
      <div className="filter-popover__header">
        <span className="filter-popover__title">FILTER BY TAGS</span>
        <button
          type="button"
          className="filter-popover__close"
          onClick={onClose}
          aria-label="Închide filtre"
        >
          <CloseIcon size={18} color="#FFFFFF" />
        </button>
      </div>

      <input
        type="text"
        className="filter-popover__search"
        placeholder="Search..."
        value={tagSearch}
        onChange={(e) => setTagSearch(e.target.value)}
        aria-label="Caută tag-uri"
      />

      <div className="filter-popover__tags">
        {filteredTags.length === 0 ? (
          <span className="filter-popover__empty">Niciun tag găsit</span>
        ) : (
          filteredTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                className={`tag-pill tag-pill--selectable ${
                  active ? 'tag-pill--selected' : ''
                }`}
                onClick={() => onToggleTag(tag)}
              >
                {tag}
              </button>
            );
          })
        )}
      </div>

      {selectedTags.length > 0 && (
        <div className="filter-popover__footer">
          <span className="filter-popover__count">
            {selectedTags.length} {selectedTags.length === 1 ? 'filtru activ' : 'filtre active'} (OR)
          </span>
          <button
            type="button"
            className="filter-popover__clear"
            onClick={onClearTags}
          >
            Elimină filtrele
          </button>
        </div>
      )}
    </div>
  );
}
