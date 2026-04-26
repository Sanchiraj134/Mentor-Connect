import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MentorList.css";

const MentorList = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/mentors")
      .then((res) => {
        setMentors(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch mentors.");
        setLoading(false);
      });
  }, []);

  const filteredMentors = mentors.filter(
    (mentor) =>
      mentor.name.toLowerCase().includes(search.toLowerCase()) ||
      mentor.skills?.join(", ").toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = async (mentor) => {
  try {
    await axios.post("http://localhost:5000/api/book", {
      mentorId: mentor._id,
      mentorName: mentor.name,
      menteeId: "123",
      time: "5:00 PM",
      date: "2026-04-25"
    });

    alert("Session Booked ✅");
  } catch (err) {
    console.log(err);
    alert("Booking failed ❌");
  }
};

  return (
    <div className="mentor-container">
      <h2 className="mentor-title">Mentor List</h2>

      <input
        type="text"
        placeholder="Search by name or skill..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mentor-search"
      />

      {loading && <p className="mentor-loading">Loading mentors...</p>}
      {error && <p className="mentor-error">{error}</p>}

      <div className="mentor-grid">
        {filteredMentors.map((mentor) => (
  <div key={mentor._id} className="mentor-card">

    <img
      src={`/images/${mentor.name.toLowerCase().split(" ")[0]}.jpg`}
      alt={mentor.name}
      className="mentor-img"
    />

    <h3>{mentor.name}</h3>
    <p>{mentor.skills?.join(", ")}</p>

    {/* 👇 ADD BUTTON HERE */}
    <button
      onClick={() => handleBook(mentor)}
      className="book-btn"
    >
      Book Session
    </button>

  </div>
))}
      </div>
    </div>
  );
};

export default MentorList;
