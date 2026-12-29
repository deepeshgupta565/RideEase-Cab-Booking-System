
import React, { useState } from "react";
import "./BookRide.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "leaflet/dist/leaflet.css";

import RideMap from "./RideMap";
import BookingConfirmation from "./BookingConfirmation";

const GEOAPIFY_API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

// Reusable Location Autocomplete Component
function LocationSearch({
  label,
  icon,
  value,
  onTextChange,
  onSelect,
  biasCoords,
  placeholder,
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchError, setSearchError] = useState("");

  React.useEffect(() => {
    if (!value.trim() || value.trim().length < 3) {
      setSuggestions([]);
      setLoading(false);
      setSearchError("");
      return;
    }

    if (!GEOAPIFY_API_KEY) {
      setSuggestions([]);
      setSearchError("Geoapify API key is missing. Check your .env file.");
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setSearchError("");

        const params = new URLSearchParams({
          text: `${value.trim()}, India`,
          format: "geojson",
          apiKey: GEOAPIFY_API_KEY,
          limit: "6",
          lang: "en",
          filter: "countrycode:in",
        });

        // Give preference to locations near the selected pickup.
        if (biasCoords) {
          params.set(
            "bias",
            `proximity:${biasCoords[1]},${biasCoords[0]}`
          );
        }

        const response = await fetch(
          `https://api.geoapify.com/v1/geocode/autocomplete?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Location search failed: ${response.status}`);
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setSuggestions(data.features || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Geoapify location error:", error);
          setSuggestions([]);
          setSearchError(
            "Unable to search locations. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, biasCoords]);

  const getLocationName = (properties) => {
    if (properties.formatted) {
      return properties.formatted;
    }

    const parts = [
      properties.name,
      properties.street,
      properties.district,
      properties.city,
      properties.state,
      properties.country,
    ].filter(Boolean);

    return [...new Set(parts)].join(", ");
  };

  const handleSelect = (feature) => {
    const coordinates = feature.geometry.coordinates;

    const selectedLocation = {
      name: getLocationName(feature.properties),
      coords: [coordinates[1], coordinates[0]],
    };

    onSelect(selectedLocation);

    setSuggestions([]);
    setShowSuggestions(false);
    setSearchError("");
  };

  return (
    <div className="location-input">
      <label>{label}</label>

      <div className="input-box">
        <i className={icon}></i>

        <input
          type="text"
          placeholder={placeholder}
          value={value}
          autoComplete="off"
          onChange={(e) => {
            onTextChange(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => {
            // Allow suggestion button click before closing.
            setTimeout(() => setShowSuggestions(false), 150);
          }}
        />

        {loading && (
          <i className="fa-solid fa-spinner fa-spin location-loading"></i>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="location-suggestions">
          {suggestions.map((feature, index) => {
            const properties = feature.properties;

            return (
              <button
                type="button"
                className="location-suggestion"
                key={`${properties.place_id || index}-${index}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(feature)}
              >
                <span className="suggestion-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </span>

                <span className="suggestion-details">
                  <strong>
                    {properties.name ||
                      properties.address_line1 ||
                      properties.street ||
                      properties.city ||
                      "Unnamed location"}
                  </strong>

                  <small>{getLocationName(properties)}</small>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {showSuggestions && !loading && searchError && (
        <div className="location-no-results">
          {searchError}
        </div>
      )}

      {showSuggestions &&
        !loading &&
        !searchError &&
        value.trim().length >= 3 &&
        suggestions.length === 0 && (
          <div className="location-no-results">
            No locations found. Try another search.
          </div>
        )}
    </div>
  );
}

// Main BookRide Component
function BookRide() {
  const [selectedVehicle, setSelectedVehicle] = useState("Mini");

  const vehicleRates = {
    Mini: 12,
    Sedan: 18,
    Suv: 25,
  };

  const selectedRates = vehicleRates[selectedVehicle];

  const [distance, setDistance] = useState(0);

  const estimatedFare = Number(distance) * selectedRates;

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);

  const [rideDate, setRideDate] = useState("");
  const [rideTime, setRideTime] = useState("");

  const [booking, setBooking] = useState(null);

  // Pickup location selection
  const handlePickupSelect = (location) => {
    setPickup(location.name);
    setPickupCoords(location.coords);
  };

  // Drop location selection
  const handleDropSelect = (location) => {
    setDrop(location.name);
    setDropCoords(location.coords);
  };

  // Swap Pickup and Drop
  const swaplocation = () => {
    setPickup(drop);
    setDrop(pickup);

    setPickupCoords(dropCoords);
    setDropCoords(pickupCoords);
  };

  // Handle Booking
  const handleBooking = () => {
    if (!pickup.trim() || !pickupCoords) {
      alert("Please select a valid pickup location from suggestions.");
      return;
    }

    if (!drop.trim() || !dropCoords) {
      alert("Please select a valid destination from suggestions.");
      return;
    }

    if (!rideDate) {
      alert("Please select pickup date");
      return;
    }

    if (!rideTime) {
      alert("Please select pickup time");
      return;
    }

    if (distance <= 0) {
      alert("Please wait until your route and distance are calculated.");
      return;
    }

    // Generate Unique Booking ID
    const bookingId = "RE" + Date.now();

    const bookingDetails = {
      bookingId,
      pickup,
      drop,
      date: rideDate,
      time: rideTime,
      vehicle: selectedVehicle,
      distance,
      fare: estimatedFare.toFixed(2),
    };

    setBooking(bookingDetails);

    alert("Booking confirmed! Your Booking ID is: " + bookingId);
  };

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

      {!booking && (
        <div className="booking-container">

          {/* Booking Form */}
          <div className="booking-form">

            <h3>Where would you like to go?</h3>

            <div className="location-wrapper">

              {/* Pickup */}
              <LocationSearch
                label="Pickup Location"
                icon="fa-solid fa-location-dot pickup-icon"
                value={pickup}
                onTextChange={(value) => {
                  setPickup(value);
                  setPickupCoords(null);
                }}
                onSelect={handlePickupSelect}
                placeholder="Enter pickup location"
              />

              {/* Swap Button */}
              <button
                className="swap-location-btn"
                type="button"
                aria-label="Swap pickup and drop locations"
                onClick={swaplocation}
              >
                ⇅
              </button>

              {/* Drop */}
              <LocationSearch
                label="Drop Location"
                icon="fa-solid fa-location-crosshairs drop-icon"
                value={drop}
                onTextChange={(value) => {
                  setDrop(value);
                  setDropCoords(null);
                }}
                onSelect={handleDropSelect}
                biasCoords={pickupCoords}
                placeholder="Enter destination"
              />

            </div>

            {/* Date and Time */}
            <div className="ride-schedule">

              <div>
                <label>Pickup Date</label>

                <input
                  type="date"
                  value={rideDate}
                  onChange={(e) => setRideDate(e.target.value)}
                />
              </div>

              <div>
                <label>Pickup Time</label>

                <input
                  type="time"
                  value={rideTime}
                  onChange={(e) => setRideTime(e.target.value)}
                />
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

                {selectedVehicle === "Mini" && (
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

                {selectedVehicle === "Sedan" && (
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

                {selectedVehicle === "Suv" && (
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

              <p>Estimated Total: ₹{estimatedFare.toFixed(2)}</p>
            </div>

            {/* Book Button */}
            <button
              className="book-ride-btn"
              type="button"
              onClick={handleBooking}
            >
              Book Your Ride
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </div>

          {/* Map */}
          <RideMap
            pickupCoords={pickupCoords}
            dropCoords={dropCoords}
            pickup={pickup}
            drop={drop}
            onDistanceChange={setDistance}
          />

        </div>
      )}

      {/* Booking Confirmation */}
      {booking && (
        <BookingConfirmation booking={booking} />
      )}

    </section>
  );
}

export default BookRide;
