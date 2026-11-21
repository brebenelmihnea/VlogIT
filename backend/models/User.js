const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true }, // Always store bcrypt-hashed
        role: { type: String, enum: ["user", "admin"], default: "user" },
    },
    { timestamps: true } // Adds createdAt (registration date) & updatedAt
);

module.exports = mongoose.model("User", userSchema);