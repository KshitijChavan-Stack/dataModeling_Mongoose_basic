import mongoose from "mongoose";

const sub_todoschema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { TimeRanges: true }
);

export const Sub_Todo = mongoose.model("Sub_Todo", sub_todoschema);
