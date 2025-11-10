import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import { connectDB } from "./src/config/db.js";
import { authRouter } from "./src/routes/auth.js";
import { todoRouter } from "./src/routes/todos.js";




const app = express();

// allow JSON in requests
app.use(express.json());

// allow frontend to call backend in dev
app.use(cors());

// mount routes
app.use("/api/auth", authRouter);
app.use("/api/todos", todoRouter);

// health check route
app.get("/", (req, res) => {
  res.send("API is running");
});

// start server after DB connects
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/merntodo";

connectDB(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
});
