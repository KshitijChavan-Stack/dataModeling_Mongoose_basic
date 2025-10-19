import mongooose from "mongoose";

const medrecordsSchema = new mongooose.Schema({}, { timeseries: true });

export const MedRecords = mongooose.model("MedRecords", medrecordsSchema);
