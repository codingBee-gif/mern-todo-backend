import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const authRouter = express.Router();

// POST /api/auth/register
authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // 1) validate
  if (!name || !email || !password) return res.status(400).json({ message: "All fields required" });

  // 2) check if email exists
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email already in use" });

  // 3) hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // 4) create user
  const user = await User.create({ name, email, passwordHash });

  // 5) make token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

  // 6) send back token and basic user info
  res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
});

// POST /api/auth/login
authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // 1) find user
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  // 2) check password
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  // 3) token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

  // 4) reply
  res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
});
