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

    password: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    profileImage: {
      type: String,
      required: true,
      default: "default.png",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
export default User;
