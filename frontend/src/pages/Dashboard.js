import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
  axios
    .get("http://localhost:5000/api/bookings/123")
    .then((res) => setBookings(res.data))
    .catch((err) => console.log(err));
}, []);

  return (
    <div className="dashboard-container">
      <h2>Hello, User 👋</h2>
<p>Role: Mentee | Email: user@example.com</p>

      <div className="dashboard-grid">
        <div className="card">
          <h3>My Appointments</h3>
          {bookings.length === 0 ? (
  <p>No bookings yet</p>
) : (
  (() => {
    const latestBooking = bookings[bookings.length - 1];
    return (
      <div>
        <p>Mentor: {latestBooking.mentorName}</p>
        <p>Time: {latestBooking.time}</p>
        <p>Date: {latestBooking.date}</p>
        <p>Status: Booked ✅</p>
      </div>
    );
  })()
)}
        </div>

        <div className="card">
  <h3>Messages</h3>
  <p>0 unread message(s)</p>
</div>

<div className="card">
  <h3>Profile Overview</h3>
  <p>Name: Sanchi</p>
  <p>Role: Mentee</p>
</div>

<div className="card">
  <h3>Progress Tracker</h3>
  <p>Sessions completed: 3/5</p>
</div>
      </div>
    </div>
  );
};

export default Dashboard;
