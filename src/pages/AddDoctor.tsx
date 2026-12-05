import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddDoctor() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    status: "Available",
    shift: ""
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/doctors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        alert("Doctor added successfully ✅");
        navigate("/doctors"); // go back to list
      } else {
        alert("Failed to add doctor ❌");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Doctor</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        
        <input name="name" placeholder="Doctor Name" onChange={handleChange} required />
        
        <input name="email" placeholder="Email" onChange={handleChange} required />
        
        <input name="department" placeholder="Department" onChange={handleChange} required />
        
        <input name="shift" placeholder="Shift (e.g. Morning)" onChange={handleChange} required />

        <select name="status" onChange={handleChange}>
          <option value="Available">Available</option>
          <option value="Busy">Busy</option>
          <option value="On Leave">On Leave</option>
        </select>

        <button type="submit">Add Doctor</button>
      </form>
    </div>
  );
}