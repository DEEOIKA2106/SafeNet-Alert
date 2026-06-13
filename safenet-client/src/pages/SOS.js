import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SOS() {

  const [location, setLocation] = useState(null);
  const [place, setPlace] = useState("");
  const [countdown, setCountdown] = useState(null);
  const [sending, setSending] = useState(false);
  const [shakeEnabled, setShakeEnabled] = useState(true);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);

  const timerRef = useRef(null);
  const lastShakeRef = useRef(0);

  /* ---------------- COUNTDOWN ---------------- */

  const startCountdown = () => {

    if (sending || countdown !== null) return;

    let timeLeft = 5;
    setCountdown(timeLeft);

    timerRef.current = setInterval(() => {

      timeLeft--;
      setCountdown(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timerRef.current);
        sendSOS();
      }

    }, 1000);

  };

  const cancelSOS = () => {
    clearInterval(timerRef.current);
    setCountdown(null);
  };

  /* ---------------- FETCH NEARBY HELP ---------------- */

  const fetchNearbyHelp = async (lat, lng) => {

    try {

      const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:3000,${lat},${lng});
        node["amenity"="police"](around:3000,${lat},${lng});
      );
      out;
      `;

      const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        { method: "POST", body: query }
      );

      const data = await response.json();

      if (!data.elements) return;

      const places = data.elements.map(el => ({
        id: el.id,
        name: el.tags?.name || "Unknown",
        type: el.tags?.amenity,
        lat: el.lat,
        lng: el.lon
      }));

      setNearbyPlaces(places);

    } catch (err) {
      console.error("Nearby help fetch failed:", err);
    }

  };

  /* ---------------- SEND SOS ---------------- */

  const sendSOS = async () => {

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setSending(true);

    navigator.geolocation.getCurrentPosition(

      async (pos) => {

        try {

          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          setLocation({ lat, lng });

          /* Reverse Geocoding */

          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );

          const geoData = await geoRes.json();
          const placeName = geoData.display_name || "Unknown Place";

          setPlace(placeName);

          /* Fetch Nearby Help */

          fetchNearbyHelp(lat, lng);

          /* Send SOS to backend */

          const res = await fetch("http://localhost:5000/sos/create", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    
  },
  body: JSON.stringify({
    userId: localStorage.getItem("userId"),
    latitude: lat,
    longitude: lng,
    place: placeName
  })
});

if (!res.ok) {
  const text = await res.text();
  console.error("Server error:", text);
  throw new Error("Failed to send SOS");
}

         

          alert("🚨 SOS Sent Successfully!");

        } catch (err) {

          console.error(err);
          alert("Failed to send SOS");

        } finally {

          setSending(false);
          setCountdown(null);

        }

      },

      () => {
        alert("Location permission denied");
        setSending(false);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000
      }

    );

  };

  /* ---------------- SHAKE DETECTION ---------------- */

  useEffect(() => {

    const handleMotion = (event) => {

      if (!shakeEnabled || sending) return;

      const { x, y, z } = event.accelerationIncludingGravity || {};
      if (x == null || y == null || z == null) return;

      const acceleration = Math.sqrt(x * x + y * y + z * z);
      const threshold = 35;
      const now = Date.now();

      if (acceleration > threshold && now - lastShakeRef.current > 3000) {
        lastShakeRef.current = now;
        alert("📱 Shake Detected!");
        startCountdown();
      }

    };

    window.addEventListener("devicemotion", handleMotion);

    return () => {
      window.removeEventListener("devicemotion", handleMotion);
      clearInterval(timerRef.current);
    };

  }, [shakeEnabled, sending]);

  /* ---------------- UI ---------------- */

  return (

    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      color: "white",
      paddingBottom: "40px"
    }}>

      <h1 style={{ marginTop: "40px" }}>Emergency SOS</h1>

      <a
        href="tel:112"
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          borderRadius: "10px",
          textDecoration: "none"
        }}
      >
        📞 Call Emergency (112)
      </a>

      <button
        onClick={() => setShakeEnabled(!shakeEnabled)}
        style={{
          marginTop: "10px",
          padding: "8px 14px",
          borderRadius: "8px",
          border: "none",
          background: shakeEnabled ? "#4caf50" : "#999",
          color: "white",
          cursor: "pointer"
        }}
      >
        {shakeEnabled ? "Shake ON" : "Shake OFF"}
      </button>

      {countdown === null ? (

        <button
          onClick={startCountdown}
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: "white",
            color: "red",
            fontSize: "36px",
            border: "none",
            marginTop: "20px",
            cursor: "pointer"
          }}
        >
          SOS
        </button>

      ) : (

        <div style={{ marginTop: "30px", textAlign: "center" }}>

          <h2>Sending in {countdown}...</h2>

          <button
            onClick={cancelSOS}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>

        </div>

      )}

      {location && (

        <>
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <p><b>Latitude:</b> {location.lat}</p>
            <p><b>Longitude:</b> {location.lng}</p>
            <p><b>Place:</b> {place}</p>
          </div>

          <MapContainer
            center={[location.lat, location.lng]}
            zoom={15}
            style={{ height: "300px", width: "90%", marginTop: "20px" }}
          >

            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            <Marker position={[location.lat, location.lng]}>
              <Popup>You are here</Popup>
            </Marker>

            {nearbyPlaces.map(place => (

              <Marker key={place.id} position={[place.lat, place.lng]}>
                <Popup>
                  <b>{place.name}</b><br />
                  {place.type}<br /><br />
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🗺 Directions
                  </a>
                </Popup>
              </Marker>

            ))}

          </MapContainer>
        </>

      )}

    </div>

  );

}