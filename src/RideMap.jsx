
import React, { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

// Automatically adjust map according to selected locations
function MapUpdater({ pickupCoords, dropCoords }) {
  const map = useMap();

  useEffect(() => {
    if (pickupCoords && dropCoords) {
      map.fitBounds([pickupCoords, dropCoords], {
        padding: [50, 50],
        maxZoom: 14,
      });
    } else if (pickupCoords) {
      map.setView(pickupCoords, 14);
    } else if (dropCoords) {
      map.setView(dropCoords, 14);
    }
  }, [pickupCoords, dropCoords, map]);

  return null;
}

function RideMap({
  pickup,
  drop,
  pickupCoords,
  dropCoords,
  onDistanceChange,
}) {
  const [routeCoords, setRouteCoords] = useState([]);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState("");

  // Get road route and calculate distance
  useEffect(() => {
    if (!pickupCoords || !dropCoords) {
      setRouteCoords([]);
      setRouteError("");
      setRouteLoading(false);
      onDistanceChange(0);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    const getRoute = async () => {
      try {
        setRouteLoading(true);
        setRouteError("");
        setRouteCoords([]);
        onDistanceChange(0);

        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${pickupCoords[1]},${pickupCoords[0]};` +
          `${dropCoords[1]},${dropCoords[0]}` +
          `?overview=full&geometries=geojson`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Route service is unavailable.");
        }

        const data = await response.json();

        if (cancelled) return;

        if (data.code === "Ok" && data.routes?.length > 0) {
          const route = data.routes[0];

          const formattedCoords = route.geometry.coordinates.map(
            (point) => [point[1], point[0]]
          );

          setRouteCoords(formattedCoords);

          const distanceInKm = route.distance / 1000;

          onDistanceChange(Number(distanceInKm.toFixed(2)));
        } else {
          setRouteCoords([]);
          onDistanceChange(0);
          setRouteError("No driving route found for these locations.");
        }
      } catch (error) {
        if (error.name !== "AbortError" && !cancelled) {
          console.error("Route error:", error);
          setRouteCoords([]);
          onDistanceChange(0);
          setRouteError("Unable to calculate route. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setRouteLoading(false);
        }
      }
    };

    getRoute();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [pickupCoords, dropCoords, onDistanceChange]);

  return (
    <div className="ride-map-wrapper">

      {routeLoading && (
        <div className="map-status">
          <i className="fa-solid fa-spinner fa-spin"></i>
          Calculating route...
        </div>
      )}

      {routeError && (
        <div className="map-status map-error">
          {routeError}
        </div>
      )}

      <MapContainer
        center={[22.9734, 78.6569]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        <MapUpdater
          pickupCoords={pickupCoords}
          dropCoords={dropCoords}
        />

        {pickupCoords && (
          <Marker position={pickupCoords}>
            <Popup>
              <strong>Pickup Location</strong>
              <br />
              {pickup}
            </Popup>
          </Marker>
        )}

        {dropCoords && (
          <Marker position={dropCoords}>
            <Popup>
              <strong>Drop Location</strong>
              <br />
              {drop}
            </Popup>
          </Marker>
        )}

        {routeCoords.length > 0 && (
          <Polyline
            positions={routeCoords}
            pathOptions={{
              color: "#EF1B24",
              weight: 5,
              opacity: 0.85,
            }}
          />
        )}

      </MapContainer>

    </div>
  );
}

export default RideMap;
