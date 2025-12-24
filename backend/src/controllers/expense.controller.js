const Expense = require("../models/Expense");

// ADD EXPENSE
exports.addExpense = async (req, res) => {
  try {
    const { amount, category, paymentMode, date, note } = req.body;

    if (!amount || !date) {
      return res.status(400).json({ message: "Amount and date are required" });
    }

    const expense = await Expense.create({
      userId: req.userId,
      amount,
      category,
      paymentMode,
      date,
      note,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Failed to add expense" });
  }
};

// GET USER EXPENSES
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};
