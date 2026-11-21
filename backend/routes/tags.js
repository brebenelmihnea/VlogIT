const express = require("express");
const Tag = require("../models/Tag");

const router = express.Router();

// GET /api/tags?search=trav
router.get("/", async (req, res) => {
    try {
        const { search } = req.query;
        const query = {};

        if (search && search.trim()) {
            const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            query.name = { $regex: escaped, $options: "i" };
        }

        const tags = await Tag.find(query).sort({ name: 1 });
        res.status(200).json(tags);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;