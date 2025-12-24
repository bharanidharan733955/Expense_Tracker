// Simple rule-based NLP parser

const CATEGORY_KEYWORDS = {
  Food: ["food", "lunch", "dinner", "breakfast", "meal"],
  Transport: ["bus", "auto", "uber", "ola", "train", "transport"],
  Shopping: ["shopping", "clothes", "amazon", "flipkart"],
  Health: ["doctor", "medicine", "hospital"],
};

const PAYMENT_KEYWORDS = {
  upi: ["upi", "gpay", "phonepe", "paytm"],
  cash: ["cash"],
  card: ["card", "credit", "debit"],
};

exports.parseExpenseText = (text) => {
  const lower = text.toLowerCase();

  // 1️⃣ Amount
  const amountMatch = lower.match(/(\d+)/);
  const amount = amountMatch ? Number(amountMatch[1]) : null;

  // 2️⃣ Category
  let category = "Others";
  for (const [key, words] of Object.entries(CATEGORY_KEYWORDS)) {
    if (words.some((w) => lower.includes(w))) {
      category = key;
      break;
    }
  }

  // 3️⃣ Payment Mode
  let paymentMode = "cash";
  for (const [mode, words] of Object.entries(PAYMENT_KEYWORDS)) {
    if (words.some((w) => lower.includes(w))) {
      paymentMode = mode;
      break;
    }
  }

  // 4️⃣ Note (remove amount & keywords)
  const note = text.replace(/\d+/g, "").trim();

  return {
    amount,
    category,
    paymentMode,
    note,
  };
};
