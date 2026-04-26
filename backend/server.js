import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import Appointment from "./models/Appointment.js";
import authRoutes from "./routes/auth.js";
import mentorRoutes from "./routes/mentor.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/mentors", mentorRoutes);

app.get("/", (req, res) => {
  res.send("Mentor Connect API is running");
});

app.get("/api/bookings/:menteeId", async (req, res) => {
  try {
    const bookings = await Appointment.find({
      menteeId: req.params.menteeId
    });
    res.json(bookings);
  } catch (err) {
    res.status(500).send("Error fetching bookings");
  }
});
app.get("/clear", async (req, res) => {
  await Appointment.deleteMany({});
  res.send("All bookings deleted");
});

app.post("/api/book", async (req, res) => {
  try {
    console.log(req.body); 

    const appt = new Appointment(req.body);
    await appt.save();

    res.send("Booked");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error booking session");
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));