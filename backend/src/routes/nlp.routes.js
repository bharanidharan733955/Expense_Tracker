const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const { addExpenseFromText } = require("../controllers/nlp.controller");

router.post("/", auth, addExpenseFromText);

module.exports = router;
