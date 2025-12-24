const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
  addExpense,
  getExpenses,
} = require("../controllers/expense.controller");

router.post("/", auth, addExpense);
router.get("/", auth, getExpenses);

module.exports = router;
