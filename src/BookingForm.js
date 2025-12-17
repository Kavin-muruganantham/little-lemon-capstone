import React, { useState } from "react";

function BookingForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!name || !date || !time || guests < 1) {
      setError("Please fill out all fields correctly.");
      return;
    }

    setError("");
    alert(`Booking confirmed for ${name} on ${date} at ${time} for ${guests} guests.`);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <h2>Reserve a Table</h2>

      <label htmlFor="name">Name:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-required="true"
      />

      <label htmlFor="date">Date:</label>
      <input
        id="date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        aria-required="true"
      />

      <label htmlFor="time">Time:</label>
      <input
        id="time"
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        aria-required="true"
      />

      <label htmlFor="guests">Guests:</label>
      <input
        id="guests"
        type="number"
        min="1"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        aria-required="true"
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;
