import mongooose from "mongoose";

const hospitalSchema = new mongooose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    addressLine1: {
      type: String,
      required: true,
    },
    addressLine2: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    specialisation: [
      {
        type: String,
      },
    ],
  },
  { timeseries: true }
);

export const Hospital = mongooose.model("Hospital", hospitalSchema);
