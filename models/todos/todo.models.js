import mongoose from "mongoose";

const todo = new mongoose.Schema(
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
      // when mongo see's this it means we;ll give a reference
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // name by the model is created
    },
    subTodos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sub_Todo",
      },
    ], // array of subtodos
  },
  { timestamps: true }
);

// (name,basedon)
export const Todo = mongoose.model("Todo", todo);
// when this will be stored in DB the name will
// be plural and converted to lowercase-> 'todos'
