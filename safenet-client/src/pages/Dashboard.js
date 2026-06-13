import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";

function Dashboard() {
  const [sosList, setSosList] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const fetchSOS = () => {
    fetch("http://localhost:5000/sos/all")
      .then(res => res.json())
      .then(data => setSosList(data))
      .catch(err => console.error("Fetch Error:", err));
  };

  useEffect(() => {
    fetchSOS();
    const interval = setInterval(fetchSOS, 5000);
    return () => clearInterval(interval);
  }, []);

  const resolveSOS = async (id) => {
    try {
      await fetch(`http://localhost:5000/sos/resolve/${id}`, {
        method: "PUT"
      });
      fetchSOS();
    } catch (err) {
      console.error("Resolve Error:", err);
    }
  };

  const filtered = sosList.filter(s =>
    filter === "ALL" ? true : s.status === filter
  );

  return (
    <div style={{
      minHeight: "100vh",
      padding: "20px",
      background: "linear-gradient(135deg, #e3f2fd, #ffffff)"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#2b7cff",
        color: "white",
        padding: "15px 25px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h2>Help Center Dashboard</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <Link
            to="/contacts"
            style={{
              background: "orange",
              color: "white",
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer",
              textDecoration: "none"
            }}
          >
            Contacts
          </Link>

          <button
            onClick={() => {
              localStorage.removeItem("isAdmin");
              window.location.href = "/admin";
            }}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* FILTER BUTTONS */}
      <div style={{ marginTop: "20px" }}>
        {["ACTIVE","RESOLVED","ALL"].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              marginRight: 10,
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              background: filter === type ? "#2b7cff" : "#ddd",
              color: filter === type ? "white" : "black"
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}>
        <table width="100%" border="1" cellPadding="10">
          <thead>
            <tr>
              <th>User</th>
              <th>Place</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(sos => (
              <tr key={sos._id}>
                <td>{sos.userId}</td>
                <td>{sos.place}</td>
                <td>{sos.status}</td>
                <td>
                  {sos.status === "ACTIVE" && (
                    <button
                      onClick={() => resolveSOS(sos._id)}
                      style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "6px"
                      }}
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MAP */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px"
      }}>
        <h3>Live SOS Locations</h3>

        <MapContainer center={[17.385, 78.4867]} zoom={6} style={{ height: "350px" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {filtered.map(sos =>
            sos.latitude && sos.longitude ? (
              <Marker key={sos._id} position={[sos.latitude, sos.longitude]}>
                <Popup>
                  User: {sos.userId} <br />
                  Place: {sos.place}
                </Popup>
              </Marker>
            ) : null
          )}
        </MapContainer>
      </div>

    </div>
  );
}

export default Dashboard;