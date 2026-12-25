import React from "react";

function BookingConfirmation({ booking }) {
  return (
    <section className="booking-confirmation">
      <div className="confirmation-icon">
        <i className="fa-solid fa-circle-check"></i>
      </div>

      <h2>Booking Confirmed!</h2>
      <p>Your ride has been successfully booked.</p>

      <h3>Booking ID: {booking.bookingId}</h3>

      <div className="confirmation-details">
        <p><strong>Pickup:</strong> {booking.pickup}</p>
        <p><strong>Drop:</strong> {booking.drop}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Time:</strong> {booking.time}</p>
        <p><strong>Vehicle:</strong> {booking.vehicle}</p>
        <p><strong>Distance:</strong> {booking.distance} km</p>
        <p><strong>Total Fare:</strong> ₹{booking.fare}</p>
        <p><strong>Status:</strong> Confirmed</p>
      </div>
      <div className="confirmation-actions">
  <button
    type="button"
    onClick={() => alert("Your Booking ID is: " + booking.bookingId)}
  >
    Track My Ride
  </button>

  <button type="button" onClick={() => window.print()}>
    <i className="fa-solid fa-print"></i> Print Receipt
  </button>
</div>
<button
  type="button"
  className="book-another-btn"
  onClick={() => window.location.reload()}
>
  <i className="fa-solid fa-plus"></i>
  Book Another Ride
</button>
    </section>
  );
}

export default BookingConfirmation;