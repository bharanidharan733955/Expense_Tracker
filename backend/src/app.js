const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Backend running" });
});

// Auth routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/expenses", require("./routes/expense.routes"));
app.use("/api/analytics", require("./routes/analytics.routes"));
app.use("/api/analytics", require("./routes/analytics.routes"));
app.use("/api/expenses/nlp", require("./routes/nlp.routes"));

module.exports = app;
