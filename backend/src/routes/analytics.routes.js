const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
  getTotalSpent,
  getMonthlySpent,
  getCategoryBreakdown,
} = require("../controllers/analytics.controller");

router.get("/total", auth, getTotalSpent);
router.get("/monthly", auth, getMonthlySpent);
router.get("/category", auth, getCategoryBreakdown);

module.exports = router;
