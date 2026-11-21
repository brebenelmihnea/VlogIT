const express = require("express");
const User = require("../models/User");
const Vlog = require("../models/Vlog");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// GET /api/users/me
router.get("/me", requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const vlogs = await Vlog.find({ creator: req.user.id }).sort({ createdAt: -1 });

        res.status(200).json({ user, vlogs });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;