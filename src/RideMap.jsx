
import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";

function RideMap({ pickup, drop, onDistanceChange }) {
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);

  // Pickup Location
  useEffect(() => {
    if (!pickup.trim()) {
      setPickupCoords(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(pickup)}&limit=1`
        );

        const data = await response.json();

        if (data.features.length > 0) {
          const coordinates = data.features[0].geometry.coordinates;

          setPickupCoords([coordinates[1], coordinates[0]]);
        } else {
          setPickupCoords(null);
        }
      } catch (error) {
        console.log("Pickup location error:", error);
        setPickupCoords(null);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [pickup]);

  // Drop Location
  useEffect(() => {
    if (!drop.trim()) {
      setDropCoords(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(drop)}&limit=1`
        );

        const data = await response.json();

        if (data.features.length > 0) {
          const coordinates = data.features[0].geometry.coordinates;

          setDropCoords([coordinates[1], coordinates[0]]);
        } else {
          setDropCoords(null);
        }
      } catch (error) {
        console.log("Drop location error:", error);
        setDropCoords(null);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [drop]);

  // Road Route and Distance
  useEffect(() => {
    if (!pickupCoords || !dropCoords) {
      setRouteCoords([]);
      onDistanceChange(0);
      return;
    }

    const getRoute = async () => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${pickupCoords[1]},${pickupCoords[0]};${dropCoords[1]},${dropCoords[0]}?overview=full&geometries=geojson`
        );

        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          const coordinates = data.routes[0].geometry.coordinates;

          const formattedCoords = coordinates.map((point) => [
            point[1],
            point[0],
          ]);

          setRouteCoords(formattedCoords);

          const distanceInKm = data.routes[0].distance / 1000;

          onDistanceChange(Number(distanceInKm.toFixed(2)));
        } else {
          setRouteCoords([]);
          onDistanceChange(0);
        }
      } catch (error) {
        console.log("Route error:", error);
        setRouteCoords([]);
        onDistanceChange(0);
      }
    };

    getRoute();
  }, [pickupCoords, dropCoords, onDistanceChange]);

  return (
    <MapContainer
      center={[22.9734, 78.6569]}
      zoom={5}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Pickup Marker */}
      {pickupCoords && (
        <Marker position={pickupCoords}>
          <Popup>Pickup Location: {pickup}</Popup>
        </Marker>
      )}

      {/* Drop Marker */}
      {dropCoords && (
        <Marker position={dropCoords}>
          <Popup>Drop Location: {drop}</Popup>
        </Marker>
      )}

      {/* Road Route */}
      {routeCoords.length > 0 && (
        <Polyline
          positions={routeCoords}
          pathOptions={{
            color: "#EF1B24",
            weight: 5,
            opacity: 0.8,
          }}
        />
      )}
    </MapContainer>
  );
}

export default RideMap;
