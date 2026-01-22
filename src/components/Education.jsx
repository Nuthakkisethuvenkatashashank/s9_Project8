import React, { useState } from "react";
import axios from "axios";

const Education = () => {
  const [city, setCity] = useState("");
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchInstitutions = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setSchools([]);

    try {
      // Step 1: Get latitude & longitude
      const geo = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        { params: { name: city, count: 1 } }
      );

      if (!geo.data.results) throw new Error();

      const { latitude, longitude } = geo.data.results[0];

      // Step 2: Overpass API query
      const query = `
        [out:json];
        (
          node["amenity"="school"](around:10000,${latitude},${longitude});
          node["amenity"="college"](around:10000,${latitude},${longitude});
          node["amenity"="university"](around:10000,${latitude},${longitude});
        );
        out body;
      `;

      const res = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        { headers: { "Content-Type": "text/plain" } }
      );

      setSchools(res.data.elements.slice(0, 8));
    } catch {
      setError("❌ Unable to fetch institutions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={ui.page}>
      <div style={ui.card}>
        <h2>🎓 Educational Institutions</h2>

        <input
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={ui.input}
        />

        <button onClick={fetchInstitutions} style={ui.button}>
          {loading ? "Loading..." : "Find Institutions"}
        </button>

        {error && <p style={ui.error}>{error}</p>}

        {schools.length > 0 && (
          <table style={ui.table}>
            <thead>
              <tr>
                <th style={ui.th}>#</th>
                <th style={ui.th}>Institution Name</th>
                <th style={ui.th}>Type</th>
              </tr>
            </thead>
            <tbody>
              {schools.map((s, index) => (
                <tr key={index}>
                  <td style={ui.td}>{index + 1}</td>
                  <td style={ui.td}>{s.tags?.name || "Unnamed"}</td>
                  <td style={ui.td}>
                    {s.tags?.amenity?.toUpperCase() || "EDUCATION"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const ui = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
    color: "#000"
  },
  card: {
    width: "520px",
    background: "#ffffff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    color: "#000"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    marginBottom: "10px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  },
  th: {
    background: "#f1f5f9",
    padding: "8px",
    borderBottom: "1px solid #cbd5e1",
    textAlign: "left"
  },
  td: {
    padding: "8px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "13px"
  },
  error: {
    color: "red",
    fontWeight: "bold",
    textAlign: "center"
  }
};

export default Education;
