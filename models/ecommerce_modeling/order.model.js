import mongoose from "mongoose";
import { product } from "./product.model";

// for every schema mongoose create a ID
const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "product",
  },
  productQuantity: {
    type: Number,
    required: true,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderPrice: {
      type: Number,
      required: true,
    },
    customer: {
      // mongoose schema dena aur types mein objectId dedo
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    orderItems: {
      // this is array bcoz the user can order multiple products
      type: [orderItemSchema], // array of type OrderItemSchema
    },
    address: {
      // we can also make a schema for address and then assign here
      type: String,
      required: true,
      lowercase: true,
    },
    status: {
      type: String,
      // you can choose only from this
      enum: ["pending", "cancelled", "deliverd"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
