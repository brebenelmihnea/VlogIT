import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_TAGS } from '../data/mockData';
import { apiRequest, getToken, resolveMediaUrl, setToken } from '../api/client';
import { AppContext } from './useApp';

function normalizeVlog(vlog) {
  if (!vlog) return vlog;
  return {
    ...vlog,
    thumbnail: resolveMediaUrl(vlog.thumbnail),
    videoUrl: resolveMediaUrl(vlog.videoUrl),
  };
}

function normalizeUser(user) {
  if (!user) return user;
  return {
    ...user,
    avatar: resolveMediaUrl(user.avatar),
  };
}

export function AppProvider({ children }) {
  const [vlogs, setVlogs] = useState([]);
  const [allTags, setAllTags] = useState(DEFAULT_TAGS);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3500);
  }, []);

  const refreshVlogs = useCallback(async () => {
    try {
      const [vlogsRes, tagsRes] = await Promise.all([
        apiRequest('/api/vlogs'),
        apiRequest('/api/vlogs/tags'),
      ]);
      setVlogs((vlogsRes.vlogs || []).map(normalizeVlog));
      if (Array.isArray(tagsRes.tags) && tagsRes.tags.length > 0) {
        setAllTags(tagsRes.tags);
      }
    } catch {

    }
  }, []);

  const refreshCurrentUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setCurrentUser(null);
      return;
    }
    try {
      const data = await apiRequest('/api/users/me');
      setCurrentUser(normalizeUser(data.user));
    } catch (err) {
      if (err.status === 401) {
        setToken('');
        setCurrentUser(null);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      await Promise.all([refreshVlogs(), refreshCurrentUser()]);
      if (active) setLoading(false);
    }
    init();
    return () => {
      active = false;
    };
  }, [refreshVlogs, refreshCurrentUser]);

  const register = async ({ fullName, phone, email, password }) => {
    try {
      const data = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: { fullName, phone, email, password },
      });
      showToast('Cont creat cu succes! Te poți autentifica acum.');
      return { ok: true, user: normalizeUser(data.user) };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const login = async ({ email, password }) => {
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      setToken(data.token);
      const user = normalizeUser(data.user);
      setCurrentUser(user);
      showToast(`Bine ai revenit, ${user.fullName}!`);
      return { ok: true, user };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const logout = () => {
    setToken('');
    setCurrentUser(null);
    showToast('Te-ai delogat cu succes.', 'info');
  };

  const resetPassword = async ({ email, resetToken, newPassword }) => {
    try {
      if (!newPassword) {
        const data = await apiRequest('/api/auth/forgot-password', {
          method: 'POST',
          body: { email },
        });
        showToast('Poți seta acum o parolă nouă!');
        return { ok: true, resetToken: data.resetToken };
      }
      await apiRequest('/api/auth/reset-password', {
        method: 'POST',
        body: { email, resetToken, newPassword },
      });
      showToast('Parola a fost resetată! Te poți loga cu noua parolă.');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const updateProfile = async ({ fullName, email, phone, avatarFile, avatar }) => {
    try {
      let data;
      if (avatarFile) {
        const formData = new FormData();
        formData.append('avatar', avatarFile);
        if (fullName) formData.append('fullName', fullName);
        if (email) formData.append('email', email);
        if (phone !== undefined) formData.append('phone', phone);
        data = await apiRequest('/api/users/me', {
          method: 'PUT',
          body: formData,
          isFormData: true,
        });
      } else {
        data = await apiRequest('/api/users/me', {
          method: 'PUT',
          body: { fullName, email, phone, avatar },
        });
      }
      const updatedUser = normalizeUser(data.user);
      setCurrentUser(updatedUser);
      await refreshVlogs();
      showToast('Profilul a fost actualizat!');
      return { ok: true, user: updatedUser };
    } catch (err) {
      showToast(err.message, 'info');
      return { ok: false, error: err.message };
    }
  };

  const createVlog = async ({ title, description, tags, videoFile, thumbnailFile }) => {
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      formData.append('tags', JSON.stringify(tags));
      if (videoFile) formData.append('video', videoFile);
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile);

      const data = await apiRequest('/api/vlogs', {
        method: 'POST',
        body: formData,
        isFormData: true,
      });

      const created = normalizeVlog(data.vlog);
      setVlogs((prev) => [created, ...prev]);
      setAllTags((prev) => Array.from(new Set([...prev, ...(created.tags || [])])));
      showToast('Vlog-ul a fost postat cu succes!');
      return { ok: true, vlog: created };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const updateVlog = async (vlogId, { title, description, tags }) => {
    try {
      const data = await apiRequest(`/api/vlogs/${vlogId}`, {
        method: 'PUT',
        body: { title, description, tags },
      });
      const updated = normalizeVlog(data.vlog);
      setVlogs((prev) => prev.map((v) => (v.id === vlogId ? updated : v)));
      setAllTags((prev) => Array.from(new Set([...prev, ...(updated.tags || [])])));
      showToast('Vlog-ul a fost actualizat!');
      return { ok: true, vlog: updated };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const deleteVlog = async (vlogId) => {
    try {
      await apiRequest(`/api/vlogs/${vlogId}`, { method: 'DELETE' });
      setVlogs((prev) => prev.filter((v) => v.id !== vlogId));
      showToast('Vlog-ul a fost șters.', 'info');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const isVlogLiked = (vlog) => {
    if (!currentUser || !vlog) return false;
    return (vlog.likedBy || []).includes(currentUser.id);
  };

  const toggleLike = async (vlogId) => {
    if (!currentUser) {
      showToast('Autentifică-te pentru a putea da like vlog-urilor!', 'info');
      return;
    }
    try {
      const data = await apiRequest(`/api/vlogs/${vlogId}/like`, {
        method: 'POST',
      });
      const updated = normalizeVlog(data.vlog);
      setVlogs((prev) => prev.map((v) => (v.id === vlogId ? updated : v)));
    } catch (err) {
      showToast(err.message, 'info');
    }
  };

  const incrementViews = async (vlogId) => {
    try {
      const data = await apiRequest(`/api/vlogs/${vlogId}/view`, {
        method: 'POST',
      });
      const updated = normalizeVlog(data.vlog);
      setVlogs((prev) => prev.map((v) => (v.id === vlogId ? updated : v)));
    } catch {

    }
  };

  const addComment = async (vlogId, text) => {
    const clean = text.trim();
    if (!clean) return { ok: false };
    try {
      const data = await apiRequest(`/api/vlogs/${vlogId}/comments`, {
        method: 'POST',
        body: { text: clean },
      });
      const updated = normalizeVlog(data.vlog);
      setVlogs((prev) => prev.map((v) => (v.id === vlogId ? updated : v)));
      return { ok: true };
    } catch (err) {
      showToast(err.message, 'info');
      return { ok: false, error: err.message };
    }
  };

  const canManageVlog = (vlog) => {
    if (!currentUser || !vlog) return false;
    return currentUser.role === 'admin' || vlog.creatorId === currentUser.id;
  };

  return (
    <AppContext.Provider
      value={{
        vlogs,
        allTags,
        currentUser,
        loading,
        toast,
        showToast,
        refreshVlogs,
        register,
        login,
        logout,
        resetPassword,
        updateProfile,
        createVlog,
        updateVlog,
        deleteVlog,
        isVlogLiked,
        toggleLike,
        incrementViews,
        addComment,
        canManageVlog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
