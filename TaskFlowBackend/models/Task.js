import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxlength: 100
    },
    description: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["A faire", "En cours", "Termine"],
      default: "A faire"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
