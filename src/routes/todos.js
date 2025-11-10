import express from "express";
import { auth } from "../middleware/auth.js";
import { Todo } from "../models/Todo.js";

export const todoRouter = express.Router();

// all todo routes require auth
todoRouter.use(auth);

// GET /api/todos  -> list my todos
todoRouter.get("/", async (req, res) => {
  const todos = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(todos);
});

// POST /api/todos  -> create a todo
todoRouter.post("/", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: "Text is required" });
  const todo = await Todo.create({ userId: req.userId, text });
  res.status(201).json(todo);
});

// PUT /api/todos/:id  -> update text or done
todoRouter.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { text, done } = req.body;
  const todo = await Todo.findOneAndUpdate(
    { _id: id, userId: req.userId },
    { $set: { ...(text !== undefined && { text }), ...(done !== undefined && { done }) } },
    { new: true }
  );
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
});

// DELETE /api/todos/:id
todoRouter.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const deleted = await Todo.findOneAndDelete({ _id: id, userId: req.userId });
  if (!deleted) return res.status(404).json({ message: "Todo not found" });
  res.json({ ok: true });
});
