import { useState } from "react";
import InputField from "./InputField";

export default function RegistrationForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pinCode: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("https://localhost:7181/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const result = await response.json();
    alert(result.message);

  } catch (error) {
    console.error(error);
    alert("Error submitting form");
  }
};
  return (
  <div style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "40px"
  }}>
    <form
      onSubmit={handleSubmit}
      style={{
        width: "420px",
        padding: "25px",
        borderRadius: "10px",
        background: "#2214e0",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Registration Form
      </h2>

      <InputField label="Name" name="name" value={form.name} onChange={handleChange} />
      <InputField label="Email" name="email" value={form.email} onChange={handleChange} />
      <InputField label="Phone" name="phone" value={form.phone} onChange={handleChange} />
      <InputField label="Address" name="address" value={form.address} onChange={handleChange} />
      <InputField label="City" name="city" value={form.city} onChange={handleChange} />
      <InputField label="State" name="state" value={form.state} onChange={handleChange} />
      <InputField label="Pin Code" name="pinCode" value={form.pinCode} onChange={handleChange} />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          background: "#0B3D91",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Submit
      </button>
    </form>
  </div>
);
}