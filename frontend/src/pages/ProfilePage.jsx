import { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { FilterMenu } from '../components/FilterMenu';
import {
  CameraIcon,
  FilterIcon,
  PlayIcon,
  HeartIcon,
  DotsVerticalIcon,
  CloseIcon,
} from '../components/Icons';

export function ProfilePage({
  navigate,
  onOpenVlog,
  onOpenAddModal,
  onManageVlog,
}) {
  const {
    currentUser,
    vlogs,
    allTags,
    isVlogLiked,
    toggleLike,
    updateProfile,
  } = useApp();

  const [selectedTags, setSelectedTags] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(currentUser?.fullName || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const avatarInputRef = useRef(null);

  const myVlogs = useMemo(() => {
    if (!currentUser) return [];
    const owned = vlogs.filter((v) => v.creatorId === currentUser.id);
    if (selectedTags.length === 0) return owned;
    return owned.filter((vlog) =>
      (vlog.tags || []).some((t) =>
        selectedTags.some((st) => st.toLowerCase() === t.toLowerCase())
      )
    );
  }, [vlogs, currentUser, selectedTags]);

  if (!currentUser) {
    return (
      <div className="page page--auth">
        <BackgroundArt variant="auth" />
        <section className="auth-card auth-card--forgot">
          <h1 className="auth-card__title">Acces restricționat</h1>
          <p className="auth-card__desc">
            Trebuie să fii autentificat pentru a-ți vedea profilul și a posta vloguri.
          </p>
          <button
            type="button"
            className="btn-auth-submit"
            onClick={() => navigate('/login')}
          >
            Log in
          </button>
        </section>
      </div>
    );
  }

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleOpenEdit = () => {
    setEditName(currentUser.fullName);
    setEditEmail(currentUser.email);
    setEditPhone(currentUser.phone);
    setEditOpen(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) return;
    const res = await updateProfile({
      fullName: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
    });
    if (res.ok) {
      setEditOpen(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await updateProfile({ avatarFile: file });
  };

  return (
    <div className="page page--profile">
      <BackgroundArt variant="profile" />

      <section className="profile-panel">
        <div className="profile-header">
          <div className="profile-header__left">
            <button
              type="button"
              className="profile-avatar"
              onClick={() => avatarInputRef.current?.click()}
              title="Schimbă poza de profil"
            >
              {currentUser.avatar ? (
                <img src={currentUser.avatar} alt={currentUser.fullName} />
              ) : (
                <CameraIcon size={46} color="#322E33" />
              )}
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarChange}
              />
            </button>

            <div className="profile-info">
              <div className="profile-info__name-row">
                <h1 className="profile-info__username">{currentUser.fullName}</h1>
                {currentUser.role === 'admin' && (
                  <span className="role-badge">ADMIN 👑</span>
                )}
              </div>
              <p className="profile-info__subs">
                Subscribers : {currentUser.subscribers.toLocaleString('ro-RO')}
              </p>
              <div className="profile-info__details">
                <span>✉ {currentUser.email}</span>
                <span>☎ {currentUser.phone}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-gray btn-profile-action"
            onClick={handleOpenEdit}
          >
            Edit Profile
          </button>
        </div>

        <div className="profile-toolbar">
          <button
            type="button"
            className="btn-gray btn-profile-action"
            onClick={onOpenAddModal}
          >
            Create Post
          </button>

          <h2 className="profile-toolbar__title">My Vlogs</h2>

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
                onClearTags={() => setSelectedTags([])}
                onClose={() => setFilterOpen(false)}
              />
            )}
          </div>
        </div>

        {myVlogs.length === 0 ? (
          <div className="empty-state">
            <p>
              {selectedTags.length > 0
                ? 'Nu ai niciun vlog cu tag-urile selectate.'
                : 'Încă nu ai postat niciun vlog. Apasă „Create Post” și începe aventura!'}
            </p>
            <button
              type="button"
              className="btn-gray btn-gray--sm"
              onClick={
                selectedTags.length > 0
                  ? () => setSelectedTags([])
                  : onOpenAddModal
              }
            >
              {selectedTags.length > 0 ? 'Elimină filtrele' : 'Post a vlog'}
            </button>
          </div>
        ) : (
          <div className="profile-grid">
            {myVlogs.map((vlog) => {
              const liked = isVlogLiked(vlog);
              return (
                <article key={vlog.id} className="profile-card">
                  <div
                    className="vlog-thumb vlog-thumb--profile"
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
                      <PlayIcon size={50} />
                    </span>
                  </div>

                  <div className="profile-card__row">
                    <h3
                      className="profile-card__title"
                      onClick={() => onOpenVlog(vlog)}
                    >
                      {vlog.title}
                    </h3>

                    <button
                      type="button"
                      className="dots-btn"
                      onClick={() => onManageVlog(vlog)}
                      aria-label="Opțiuni vlog"
                      title="Editează / Șterge vlog"
                    >
                      <DotsVerticalIcon size={22} />
                    </button>
                  </div>

                  <div className="profile-card__meta">
                    <button
                      type="button"
                      className={`like-btn like-btn--sm ${liked ? 'like-btn--liked' : ''}`}
                      onClick={() => toggleLike(vlog.id)}
                      aria-label={liked ? 'Scoate like' : 'Dă like'}
                    >
                      <HeartIcon size={18} filled={liked} />
                      <span>{vlog.likes}</span>
                    </button>
                    <span className="profile-card__views">{vlog.views} views</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {editOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && setEditOpen(false)}
        >
          <div className="modal-box modal-box--sm" role="dialog" aria-modal="true" aria-label="Edit Profile">
            <button
              type="button"
              className="modal-close"
              onClick={() => setEditOpen(false)}
              aria-label="Închide"
            >
              <CloseIcon size={26} color="#FFFFFF" />
            </button>

            <h2 className="modal-title">Edit Profile</h2>
            <form className="modal-form" onSubmit={handleSaveProfile}>
              <label className="modal-field">
                <span>Full name:</span>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                />
              </label>

              <label className="modal-field">
                <span>E-mail:</span>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  required
                />
              </label>

              <label className="modal-field">
                <span>Telephone:</span>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                />
              </label>

              <button type="submit" className="btn-modal-dark">
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
