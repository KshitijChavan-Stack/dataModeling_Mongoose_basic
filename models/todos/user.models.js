import mongoose from "mongoose";

// new keyword is imp
const userScheme = new mongoose.Schema(
  {
    // username : String,
    // email : String,
    // isActive : Boolean
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } //-> createdat and updatedat
);

// we need to export to create a schema,bcoz this schemas are used
// in many other files
export const User = mongoose.model("User", userScheme);
// .model('name',on what base)
// when we give this models to mondoDB the model name
// goes to plural and in lowercase
