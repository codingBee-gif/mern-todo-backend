import mongoose from "mongoose";

// define fields for a user
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true }
  },
  { timestamps: true }
);

// create a model named "User" using the schema
export const User = mongoose.model("User", userSchema);
