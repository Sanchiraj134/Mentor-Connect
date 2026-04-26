import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  mentorId: String,
  mentorName: String,
  menteeId: String,
  time: String,
  date: String
});

export default mongoose.model("Appointment", appointmentSchema);