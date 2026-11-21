require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const vlogRoutes = require("./routes/vlogs");
const tagRoutes = require("./routes/tags");

const app = express();
connectDB();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/vlogs", vlogRoutes);
app.use("/api/tags", tagRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Vlog IT API is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));