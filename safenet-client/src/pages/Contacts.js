import { useState, useEffect } from "react";
import axios from "axios";

function Contacts() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("userId");

  // Fetch Contacts
  const fetchContacts = async () => {
    if (!userId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/contact/all/${userId}`
      );
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Add Contact
  const addContact = async () => {
    if (!name || !phone || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/contact/add", {
        userId,
        name,
        phone,
        email
      });

      alert("Contact Saved");

      setName("");
      setPhone("");
      setEmail("");

      fetchContacts();
    } catch (err) {
      alert("Failed to save contact");
    } finally {
      setLoading(false);
    }
  };

  // Delete Contact
  const deleteContact = async (id) => {
    if (!window.confirm("Delete this contact?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/contact/delete/${id}`
      );
      fetchContacts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const callNumber = (num) => {
    if (!num) return;
    window.location.href = `tel:${num}`;
  };

  const smsNumber = (num) => {
    if (!num) return;
    window.location.href = `sms:${num}`;
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Emergency Contacts</h2>

      {/* Emergency Buttons */}
      <div style={emergencyRow}>
        <button style={policeBtn} onClick={() => callNumber("100")}>
          🚓 Police
        </button>
        <button style={ambulanceBtn} onClick={() => callNumber("108")}>
          🚑 Ambulance
        </button>
        <button style={fireBtn} onClick={() => callNumber("101")}>
          🔥 Fire
        </button>
      </div>

      <div style={mainGrid}>
        {/* LEFT SIDE FORM */}
        <div style={formCard}>
          <h3>Add Contact</h3>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <button onClick={addContact} style={saveBtn}>
            {loading ? "Saving..." : "Save Contact"}
          </button>
        </div>

        {/* RIGHT SIDE CONTACTS */}
        <div style={contactsCard}>
          <h3>Saved Contacts</h3>

          {contacts.length === 0 ? (
            <p>No Contacts Found</p>
          ) : (
            contacts.map((c) => (
              <div key={c._id} style={contactRow}>
                <div>
                  <strong>{c.name}</strong>
                  <p>{c.phone}</p>
                  <p style={{ color: "#666" }}>{c.email}</p>
                </div>

                <div style={actionButtons}>
                  <button
                    onClick={() => callNumber(c.phone)}
                    style={callBtn}
                  >
                    Call
                  </button>

                  <button
                    onClick={() => smsNumber(c.phone)}
                    style={smsBtn}
                  >
                    SMS
                  </button>

                  <button
                    onClick={() => deleteContact(c._id)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* STYLES */

const pageStyle = {
  minHeight: "100vh",
  padding: "40px",
  background: "#f4f6fb"
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "20px"
};

const emergencyRow = {
  display: "flex",
  justifyContent: "center",
  gap: "15px",
  marginBottom: "30px"
};

const mainGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1.5fr",
  gap: "30px",
  maxWidth: "1000px",
  margin: "auto"
};

const formCard = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
};

const contactsCard = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
};

const contactRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px",
  marginTop: "10px",
  borderRadius: "10px",
  background: "#f9fafc"
};

const actionButtons = {
  display: "flex",
  gap: "10px"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const saveBtn = {
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const callBtn = {
  background: "#22c55e",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const smsBtn = {
  background: "#3b82f6",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const policeBtn = {
  background: "#ef4444",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const ambulanceBtn = {
  background: "#22c55e",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const fireBtn = {
  background: "#f97316",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Contacts;