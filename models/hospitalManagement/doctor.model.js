import mongooose from "mongoose";

const numberOfHoursInHospital = new mongooose.Schema({
  hospitalNames: {
    type: mongooose.Schema.Types.ObjectId,
    ref: "Hospital",
  },
  Hours: {
    type: Number,
    required: true,
  },
});

const doctorSchema = new mongooose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
      default: "BHMS",
    },
    practiceExperince: {
      type: Number,
      default: 0,
    },
    workInHospitals: {
      // the number of hospitals can be many so the array is required
      type: [numberOfHoursInHospital],
      // definng a new schema and then passing it here
    },
  },
  { timeseries: true }
);

export const Doctor = mongooose.model("Doctor", doctorSchema);
