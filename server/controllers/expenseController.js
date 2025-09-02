import Expense from "../models/expense.js";

export const getExpenses = async (req, res) => {
  const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
  res.json(expenses);
};

export const addExpense = async (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = await Expense.create({ user: req.userId, title, amount, category, date });
  res.status(201).json(expense);
};

export const deleteExpense = async (req, res) => {
  await Expense.findOneAndDelete({ _id: req.params.id, user: req.userId });
  res.json({ message: "Deleted" });
};
