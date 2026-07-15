const express = require("express");
const app = express();

const analyticsRoutes = require("./routes/analyticsRoutes");

app.use(express.json());

app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
    res.send("Analytics Backend is Running!");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});