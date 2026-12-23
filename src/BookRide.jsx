import React, { useState } from "react";
import "./BookRide.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function BookRide() {
  const [selectedVehicle, setSelectedVehicle] = useState("Mini");
  const vehicleRates = {
    Mini: 12,
    Sedan: 18,
    Suv: 25,
  };
  const  selectedRates=vehicleRates[selectedVehicle];
  const [distance,setdisctance]=useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const swaplocation = ()=>{
    setPickup(drop)
    setDrop(pickup)
  }
  return (
    <section className="book-ride-section" id="ride">
      {/* Section Heading */}
      <div className="booking-heading">
        <span>BOOK YOUR JOURNEY</span>

        <h2>
          Book Your Ride,
          <span> Travel Your Way.</span>
        </h2>

        <p>
          Your journey starts here. Choose your destination and enjoy a
          comfortable ride with RideEase.
        </p>
      </div>

      {/* Main Booking Container */}
      <div className="booking-container">
        {/* Left Side - Booking Form */}
        <div className="booking-form">
          <h3>Where would you like to go?</h3>

          {/* Pickup and Drop */}
          <div className="location-wrapper">
            {/* Pickup Location */}
            <div className="location-input">
              <label>Pickup Location</label>

              <div className="input-box">
                <i className="fa-solid fa-location-dot pickup-icon"></i>

                <input type="text" placeholder="Enter pickup location" 
                    value={pickup}
                    onChange={(e)=>setPickup(e.target.value)}
                
                />
              </div>
            </div>

            {/* Swap Button */}
            <button
              className="swap-location-btn"
              type="button"
              aria-label="Swap pickup and drop locations"
                onClick={swaplocation}
            >
              ⇅
            </button>

            {/* Drop Location */}
            <div className="location-input">
              <label>Drop Location</label>

              <div className="input-box">
                <i className="fa-solid fa-location-crosshairs drop-icon"></i>

                <input type="text" placeholder="Enter destination" 
                    value={drop}
                    onChange={(e)=>setDrop(e.target.value)}

                />
              </div>
            </div>
          </div>

          {/* Date and Time */}
          <div className="ride-schedule">
            <div>
              <label>Pickup Date</label>

              <input type="date" />
            </div>

            <div>
              <label>Pickup Time</label>

              <input type="time" />
            </div>
          </div>

          {/* Vehicle Selection */}

          <h3 className="vehicle-heading">Choose Your Ride</h3>

          <div className="vehicle-options">
            {/* Mini */}
            <div
              className={`vehicle-card ${
                selectedVehicle === "Mini" ? "selected" : ""
              }`}
              onClick={() => setSelectedVehicle("Mini")}
            >
              <div className="vehicle-image">
                <img src="Mini.png" alt="Maruti Suzuki Swift Mini" />
              </div>

              <div className="vehicle-details">
                <h4>Mini</h4>
                <p>Affordable ride</p>
                <span className="vehicle-price">₹12/km</span>
              </div>
              {selectedVehicle == "Mini" && (
                <div className="selected-check">
                  <i className="fa-solid fa-check"></i>
                </div>
              )}
            </div>

            {/* Sedan */}
            <div
              className={`vehicle-card ${
                selectedVehicle === "Sedan" ? "selected" : ""
              }`}
              onClick={() => setSelectedVehicle("Sedan")}
            >
              <div className="vehicle-image">
                <img src="Sedan.png" alt="Honda City Sedan" />
              </div>

              <div className="vehicle-details">
                <h4>Sedan</h4>
                <p>Comfortable ride</p>
                <span className="vehicle-price">₹18/km</span>
              </div>
              {selectedVehicle == "Sedan" && (
                <div className="selected-check">
                  <i className="fa-solid fa-check"></i>
                </div>
              )}
            </div>

            {/* SUV */}
            <div
              className={`vehicle-card ${
                selectedVehicle === "Suv" ? "selected" : ""
              }`}
              onClick={() => setSelectedVehicle("Suv")}
            >
              <div className="vehicle-image">
                <img src="Suv.png" alt="Hyundai Creta SUV" />
              </div>

              <div className="vehicle-details">
                <h4>SUV</h4>
                <p>Premium space</p>
                <span className="vehicle-price">₹25/km</span>
              </div>
              {selectedVehicle == "Suv" && (
                <div className="selected-check">
                  <i className="fa-solid fa-check"></i>
                </div>
              )}
            </div>
          </div>

          {/* Fare Estimate */}
          <div className="fare-estimate">
            <p>Estimated Fare</p>

            <h2>₹{selectedRates}/km</h2>
          </div>

          {/* Book Button */}
          <button className="book-ride-btn" type="button">
            Book Your Ride
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {/* Right Side - Promotional Panel */}
        <div className="booking-visual">
          <div className="visual-content">
            <span>YOUR RIDE, YOUR WAY</span>

            <h2>
              Every Journey
              <br />
              Begins With Us.
            </h2>

            <p>Safe, reliable and comfortable rides whenever you need them.</p>
          </div>

          <div className="visual-car">
            <i className="fa-solid fa-car-side"></i>
          </div>

          {/* Decorative Circles */}
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>
        </div>
      </div>
    </section>
  );
}

export default BookRide;
