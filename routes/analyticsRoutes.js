const express = require("express");
const router = express.Router();

const analyticsController = require("../controllers/analyticsController");

// Get analytics
router.get("/trends", analyticsController.getAnalytics);

// Update analytics
router.put("/:id", analyticsController.updateAnalytics);

// Approve analytics
router.put("/:id/approve", analyticsController.approveAnalytics);

module.exports = router;