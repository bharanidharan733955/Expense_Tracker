const Expense = require("../models/Expense");
const { parseExpenseText } = require("../utils/nlpParser");

exports.addExpenseFromText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text is required" });
    }

    const parsed = parseExpenseText(text);

    if (!parsed.amount) {
      return res.status(400).json({ message: "Could not detect amount" });
    }

    const expense = await Expense.create({
      userId: req.userId,
      amount: parsed.amount,
      category: parsed.category,
      paymentMode: parsed.paymentMode,
      date: new Date(),
      note: parsed.note,
      source: "nlp",
    });

    res.status(201).json({
      message: "Expense added via NLP",
      expense,
      parsed,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to add NLP expense" });
  }
};
