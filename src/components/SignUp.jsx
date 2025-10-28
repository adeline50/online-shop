import React, { useState } from "react";

export default function UsersForm() {
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    province: "",
    district: "",
    sector: "",
    cell: "",
    village: "",
    street: "",
  });

  // Sample location hierarchy
  const locationsData = {
    Kigali: {
      Gasabo: {
        Sector1: {
          Cell1: ["Village1", "Village2"],
          Cell2: ["Village3", "Village4"],
        },
        Sector2: {
          Cell3: ["Village5", "Village6"],
        },
      },
      Nyarugenge: {
        Sector3: {
          Cell4: ["Village7", "Village8"],
        },
      },
    },
    "Southern Province": {
      Huye: {
        Sector4: {
          Cell5: ["Village9", "Village10"],
        },
      },
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Reset dependent fields if higher level changes
    let updatedUser = { ...newUser, [name]: value };

    if (name === "province") {
      updatedUser.district = "";
      updatedUser.sector = "";
      updatedUser.cell = "";
      updatedUser.village = "";
      updatedUser.street = "";
    } else if (name === "district") {
      updatedUser.sector = "";
      updatedUser.cell = "";
      updatedUser.village = "";
      updatedUser.street = "";
    } else if (name === "sector") {
      updatedUser.cell = "";
      updatedUser.village = "";
      updatedUser.street = "";
    } else if (name === "cell") {
      updatedUser.village = "";
      updatedUser.street = "";
    } else if (name === "village") {
      updatedUser.street = "";
    }

    setNewUser(updatedUser);
  };

  const handleSubmit = () => {
    if (!newUser.firstName || !newUser.lastName || !newUser.email) {
      alert("Please fill in at least First Name, Last Name, and Email.");
      return;
    }
    alert("User submitted!\n" + JSON.stringify(newUser, null, 2));
    setNewUser({
      firstName: "",
      lastName: "",
      email: "",
      province: "",
      district: "",
      sector: "",
      cell: "",
      village: "",
      street: "",
    });
  };

  // Generate options based on selections
  const provinces = Object.keys(locationsData);
  const districts = newUser.province ? Object.keys(locationsData[newUser.province]) : [];
  const sectors = newUser.province && newUser.district ? Object.keys(locationsData[newUser.province][newUser.district]) : [];
  const cells = newUser.province && newUser.district && newUser.sector ? Object.keys(locationsData[newUser.province][newUser.district][newUser.sector]) : [];
  const villages = newUser.province && newUser.district && newUser.sector && newUser.cell ? locationsData[newUser.province][newUser.district][newUser.sector][newUser.cell] : [];

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Add New User</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "15px",
        background: "#f9f9f9",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      }}>
        {/* Basic info */}
        <input type="text" name="firstName" placeholder="First Name" value={newUser.firstName} onChange={handleChange}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", outline: "none" }} />
        <input type="text" name="lastName" placeholder="Last Name" value={newUser.lastName} onChange={handleChange}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", outline: "none" }} />
        <input type="email" name="email" placeholder="Email" value={newUser.email} onChange={handleChange}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", outline: "none" }} />

        {/* Location selects */}
        <select name="province" value={newUser.province} onChange={handleChange} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}>
          <option value="">Select Province</option>
          {provinces.map((p, i) => <option key={i} value={p}>{p}</option>)}
        </select>

        <select name="district" value={newUser.district} onChange={handleChange} disabled={!newUser.province} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}>
          <option value="">Select District</option>
          {districts.map((d, i) => <option key={i} value={d}>{d}</option>)}
        </select>

        <select name="sector" value={newUser.sector} onChange={handleChange} disabled={!newUser.district} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}>
          <option value="">Select Sector</option>
          {sectors.map((s, i) => <option key={i} value={s}>{s}</option>)}
        </select>

        <select name="cell" value={newUser.cell} onChange={handleChange} disabled={!newUser.sector} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}>
          <option value="">Select Cell</option>
          {cells.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>

        <select name="village" value={newUser.village} onChange={handleChange} disabled={!newUser.cell} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}>
          <option value="">Select Village</option>
          {villages.map((v, i) => <option key={i} value={v}>{v}</option>)}
        </select>

        <input type="text" name="street" placeholder="Street" value={newUser.street} onChange={handleChange} style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", outline: "none" }} />

        <button onClick={handleSubmit} style={{
          gridColumn: "1 / -1",
          padding: "14px",
          background: "#007BFF",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "16px",
        }}>Submit</button>
      </div>
    </div>
  );
}
