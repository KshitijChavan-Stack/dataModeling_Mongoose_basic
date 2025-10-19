import mongoose, { Types } from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // in object the the order don't matter
    name: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    productImg: {
      type: String, // url string from cloudinary
      required: false,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ref must be given
    },
  },
  { timestamps: true }
);

export const product = mongoose.model("product", productSchema);
