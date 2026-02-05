import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    number: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    googleId: {
      type: String,
      unique: true,
    },
    userType: {
      type: String,
      enum: ["google", "regular", "hybrid"],
      required: true,
    },
  },

  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
