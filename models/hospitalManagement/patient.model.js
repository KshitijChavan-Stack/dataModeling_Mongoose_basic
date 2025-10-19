import mongooose from "mongoose";

const patientSchema = new mongooose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    diagonasiedWith: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
      lowercase: true,
    },
    age: {
      type: Number,
      required: true,
    },
    bloodGroup: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    admittedIn: {
      // refernce of another schema is required
      type: mongooose.Schema.Types.ObjectId,
      ref: "Hospital",
    },
  },
  { timeseries: true }
);

export const Patient = mongooose.model("Patient", patientSchema);
