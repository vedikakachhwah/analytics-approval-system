const express = require("express");
const cors = require("cors");

const app = express();

const analyticsRoutes = require("./routes/analyticsRoutes");

app.use(cors());
app.use(express.json());

// Serve frontend files from the public folder
app.use(express.static("public"));

// API Routes
app.use("/api/analytics", analyticsRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});