const mongoose = require("mongoose");

const vlogSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        imageUrl: { type: String, default: "" },
        videoUrl: { type: String, default: "" },
        views: { type: Number, default: 0 },
        tags: [{ type: String, trim: true }],
        likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        likesCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Vlog", vlogSchema);