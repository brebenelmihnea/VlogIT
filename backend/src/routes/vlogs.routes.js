import { Router } from 'express';
import { Vlog } from '../models/Vlog.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

const DEFAULT_TAGS = [
  'IT',
  'SEDINTA',
  'SPORT',
  'Raffa',
  'Hampi',
  'Workshop',
  'Victoria',
  'Sidequest',
  'Regie',
  'Gaming',
  'Travel',
  'Random',
];

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseTagsInput(raw) {
  if (!raw) return ['IT'];
  let list = [];
  if (Array.isArray(raw)) {
    list = raw;
  } else if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = trimmed.split(',');
      }
    } else {
      list = trimmed.split(',');
    }
  }
  const clean = Array.from(
    new Set(list.map((t) => String(t).trim()).filter(Boolean))
  ).slice(0, 8);
  return clean.length ? clean : ['IT'];
}

router.get('/tags', async (req, res, next) => {
  try {
    const dbTags = await Vlog.distinct('tags');
    const merged = Array.from(new Set([...DEFAULT_TAGS, ...dbTags.filter(Boolean)]));
    const search = String(req.query.search || '').trim().toLowerCase();
    const tags = search
      ? merged.filter((tag) => tag.toLowerCase().includes(search))
      : merged;
    return res.status(200).json({ tags });
  } catch (err) {
    return next(err);
  }
});

router.get('/leaderboard', async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 3, 1), 20);
    const vlogs = await Vlog.find()
      .sort({ likes: -1, views: -1, createdAt: -1 })
      .limit(limit);
    return res.status(200).json({
      vlogs: vlogs.map((v) => v.toClientJSON()),
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { tags, search, creator } = req.query;
    const filter = {};

    if (creator) {
      filter.creator = creator;
    }

    if (tags) {
      const tagList = String(tags)
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagList.length > 0) {
        filter.tags = {
          $in: tagList.map((t) => new RegExp(`^${escapeRegex(t)}$`, 'i')),
        };
      }
    }

    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [
        { title: rx },
        { description: rx },
        { creatorName: rx },
        { tags: rx },
      ];
    }

    const vlogs = await Vlog.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      vlogs: vlogs.map((v) => v.toClientJSON()),
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }
    return res.status(200).json({ vlog: vlog.toClientJSON() });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/',
  requireAuth,
  upload.fields([
    { name: 'video', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 },
  ]),
  async (req, res, next) => {
    try {
      const { title, description, tags, thumbnail, videoUrl } = req.body || {};

      if (!title || !String(title).trim() || !description || !String(description).trim()) {
        return res.status(400).json({
          error: 'Numele vlog-ului și descrierea sunt obligatorii.',
        });
      }

      const uploadedVideo = req.files?.video?.[0];
      const uploadedThumb = req.files?.thumbnail?.[0];

      const vlog = await Vlog.create({
        title: String(title).trim(),
        description: String(description).trim(),
        creator: req.user._id,
        creatorName: req.user.fullName,
        tags: parseTagsInput(tags),
        videoUrl: uploadedVideo ? `/uploads/${uploadedVideo.filename}` : String(videoUrl || ''),
        thumbnail: uploadedThumb ? `/uploads/${uploadedThumb.filename}` : String(thumbnail || ''),
      });

      return res.status(201).json({
        message: 'Vlog-ul a fost postat cu succes!',
        vlog: vlog.toClientJSON(),
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }

    const isOwner = vlog.creator.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Nu ai permisiunea să editezi acest vlog.' });
    }

    const { title, description, tags } = req.body || {};
    if (typeof title === 'string' && title.trim()) {
      vlog.title = title.trim();
    }
    if (typeof description === 'string' && description.trim()) {
      vlog.description = description.trim();
    }
    if (tags !== undefined) {
      vlog.tags = parseTagsInput(tags);
    }

    await vlog.save();
    return res.status(200).json({
      message: 'Vlog-ul a fost actualizat!',
      vlog: vlog.toClientJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }

    const isOwner = vlog.creator.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Nu ai permisiunea să ștergi acest vlog.' });
    }

    await vlog.deleteOne();
    return res.status(200).json({ message: 'Vlog-ul a fost șters.', id: req.params.id });
  } catch (err) {
    return next(err);
  }
});

router.post('/:id/like', requireAuth, async (req, res, next) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }

    const userId = req.user._id.toString();
    const alreadyLiked = vlog.likedBy.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      vlog.likedBy = vlog.likedBy.filter((id) => id.toString() !== userId);
      vlog.likes = Math.max(0, vlog.likes - 1);
    } else {
      vlog.likedBy.push(req.user._id);
      vlog.likes += 1;
    }

    await vlog.save();
    return res.status(200).json({
      liked: !alreadyLiked,
      likes: vlog.likes,
      vlog: vlog.toClientJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/:id/view', async (req, res, next) => {
  try {
    const vlog = await Vlog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }
    return res.status(200).json({ vlog: vlog.toClientJSON() });
  } catch (err) {
    return next(err);
  }
});

router.post('/:id/comments', optionalAuth, async (req, res, next) => {
  try {
    const { text } = req.body || {};
    if (!text || !String(text).trim()) {
      return res.status(400).json({ error: 'Comentariul nu poate fi gol.' });
    }

    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ error: 'Vlog-ul nu a fost găsit.' });
    }

    vlog.comments.push({
      author: req.user ? req.user.fullName : 'Vizitator IT',
      authorId: req.user ? req.user._id : null,
      text: String(text).trim(),
    });

    await vlog.save();
    return res.status(201).json({ vlog: vlog.toClientJSON() });
  } catch (err) {
    return next(err);
  }
});

export default router;
