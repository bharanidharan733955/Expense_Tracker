const Expense = require("../models/Expense");
const mongoose = require("mongoose");

exports.getTotalSpent = async (req, res) => {
  try {
    const result = await Expense.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.userId),
        },
      },
      {
        $group: {
          _id: null,
          totalSpent: { $sum: "$amount" },
        },
      },
    ]);

    res.json({
      totalSpent: result[0]?.totalSpent || 0,
    });
  } catch (error) {
    console.error("ANALYTICS ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getMonthlySpent = async (req, res) => {
  try {
    const year = parseInt(req.query.year);
    const month = parseInt(req.query.month) - 1; // JS months start at 0

    if (isNaN(year) || isNaN(month)) {
      return res.status(400).json({ message: "Year and month are required" });
    }

    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 1);

    const result = await Expense.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.userId),
          date: { $gte: start, $lt: end },
        },
      },
      {
        $group: {
          _id: null,
          monthlySpent: { $sum: "$amount" },
        },
      },
    ]);

    res.json({
      year,
      month: month + 1,
      monthlySpent: result[0]?.monthlySpent || 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to calculate monthly spending" });
  }
};
exports.getCategoryBreakdown = async (req, res) => {
  try {
    const year = parseInt(req.query.year);
    const month = parseInt(req.query.month) - 1;

    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 1);

    const result = await Expense.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.userId),
          date: { $gte: start, $lt: end },
          category: { $exists: true, $ne: null }, // ✅ ADD HERE
        },
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          total: 1,
        },
      },
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to calculate category breakdown" });
  }
};
