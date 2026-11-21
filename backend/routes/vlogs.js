const express = require("express");
const mongoose = require("mongoose");
const Vlog = require("../models/Vlog");
const Tag = require("../models/Tag");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const upload = require("../middleware/upload");


const parseTags = (rawTags) => {
  if (!rawTags) return [];
  if (Array.isArray(rawTags)) {
    return [...new Set(rawTags.map((t) => String(t).trim()).filter(Boolean))];
  }
  if (typeof rawTags === "string") {
    try {
      const parsed = JSON.parse(rawTags);
      if (Array.isArray(parsed)) {
        return [...new Set(parsed.map((t) => String(t).trim()).filter(Boolean))];
      }
    } catch {
    }
    return [...new Set(rawTags.split(",").map((t) => t.trim()).filter(Boolean))];
  }
  return [];
};

router.post("/", requireAuth, upload.single("image"), async (req, res) => {
  try {
    const { title, description, videoUrl = "", tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const imageUrl = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : req.body.imageUrl || "";

    const cleanTags = parseTags(tags);

    const vlog = await Vlog.create({
      title,
      description,
      imageUrl,
      videoUrl,
      tags: cleanTags,
      creator: req.user.id,
    });

    await syncTags(cleanTags);

    const populated = await vlog.populate("creator", "name email");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// PUT /api/vlogs/:id  (Owner only, supports replacing the image)
router.put("/:id", requireAuth, upload.single("image"), async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid vlog ID" });
    }

    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found" });
    }

    if (vlog.creator.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own vlogs" });
    }

    const { title, description, videoUrl, tags } = req.body;
    if (title !== undefined) vlog.title = title;
    if (description !== undefined) vlog.description = description;
    if (videoUrl !== undefined) vlog.videoUrl = videoUrl;

    if (req.file) {
      vlog.imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl !== undefined) {
      vlog.imageUrl = req.body.imageUrl;
    }

    if (tags !== undefined) {
      const cleanTags = parseTags(tags);
      vlog.tags = cleanTags;
      await syncTags(cleanTags);
    }

    await vlog.save();
    res.status(200).json(vlog);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

const syncTags = async (tags) => {
    if (!Array.isArray(tags) || tags.length === 0) return;
    const ops = tags.map((name) => ({
        updateOne: {
            filter: { name },
            update: { $setOnInsert: { name } },
            upsert: true,
        },
    }));
    await Tag.bulkWrite(ops);
};

// GET /api/vlogs?tags=Travel,Gaming  (OR logic)
router.get("/", async (req, res) => {
    try {
        const query = {};

        if (req.query.tags) {
            const tagList = req.query.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean);

            if (tagList.length > 0) {
                query.tags = { $in: tagList }; // Matches posts containing at least one selected tag
            }
        }

        const vlogs = await Vlog.find(query)
            .populate("creator", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(vlogs);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// GET /api/vlogs/leaderboard  (Top 3 by likes descending)
// GET /api/vlogs/leaderboard?limit=3
router.get("/leaderboard", async (req, res) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 3, 1), 20);

    const topVlogs = await Vlog.find()
      .populate("creator", "name")
      .sort({ likesCount: -1, createdAt: -1 })
      .limit(limit);

    res.status(200).json(topVlogs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/vlogs/:id  (Single post details)
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog ID" });
        }

        const vlog = await Vlog.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        ).populate("creator", "name email");

        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }

        res.status(200).json(vlog);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// POST /api/vlogs  (Authenticated users only)
router.post("/", requireAuth, async (req, res) => {
    try {
        const { title, description, imageUrl = "", videoUrl = "", tags = [] } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: "Title and description are required" });
        }

        const cleanTags = [...new Set(
            (Array.isArray(tags) ? tags : [])
                .map((t) => String(t).trim())
                .filter(Boolean)
        )];

        const vlog = await Vlog.create({
            title,
            description,
            imageUrl,
            videoUrl,
            tags: cleanTags,
            creator: req.user.id,
        });

        await syncTags(cleanTags);

        const populated = await vlog.populate("creator", "name email");
        res.status(201).json(populated);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// PATCH /api/vlogs/:id/like  (Persistent like / unlike toggle)
router.patch("/:id/like", requireAuth, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog ID" });
        }

        const vlog = await Vlog.findById(req.params.id);
        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }

        const userId = req.user.id;
        const alreadyLiked = vlog.likes.some((id) => id.toString() === userId);

        if (alreadyLiked) {
            vlog.likes = vlog.likes.filter((id) => id.toString() !== userId);
        } else {
            vlog.likes.push(userId);
        }

        vlog.likesCount = vlog.likes.length;
        await vlog.save();

        res.status(200).json({
            id: vlog._id,
            liked: !alreadyLiked,
            likesCount: vlog.likesCount,
            likes: vlog.likes,
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// PUT /api/vlogs/:id  (Owner only)
router.put("/:id", requireAuth, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog ID" });
        }

        const vlog = await Vlog.findById(req.params.id);
        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }

        if (vlog.creator.toString() !== req.user.id) {
            return res.status(403).json({ message: "You can only edit your own vlogs" });
        }

        const { title, description, imageUrl, videoUrl, tags } = req.body;
        if (title !== undefined) vlog.title = title;
        if (description !== undefined) vlog.description = description;
        if (imageUrl !== undefined) vlog.imageUrl = imageUrl;
        if (videoUrl !== undefined) vlog.videoUrl = videoUrl;
        if (Array.isArray(tags)) {
            const cleanTags = [...new Set(tags.map((t) => String(t).trim()).filter(Boolean))];
            vlog.tags = cleanTags;
            await syncTags(cleanTags);
        }

        await vlog.save();
        res.status(200).json(vlog);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// DELETE /api/vlogs/:id  (Owner or Admin)
router.delete("/:id", requireAuth, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog ID" });
        }

        const vlog = await Vlog.findById(req.params.id);
        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }

        const isOwner = vlog.creator.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "Not authorized to delete this vlog" });
        }

        await vlog.deleteOne();
        res.status(200).json({ message: "Vlog deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;