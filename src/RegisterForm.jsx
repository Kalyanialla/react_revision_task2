import React, { useState } from "react";
import FormField from "./FormField";

 export function RegisterForm() {
  // 🧠 Step 1: Create state to store user data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
    hobby: "",
  });

 
  const handleChange = (e) => {
    setFormData({
      ...formData, // store before values
      [e.target.name]: e.target.value, 
    });
  };
  // console.log(formData)


  const handleSubmit = (e) => {
    e.preventDefault(); 


    if (formData.age < 10) {
      alert("Age must be greater than 10!");
      return;
    }

    alert("Registration successful!");

    // reset form
    setFormData({
      name: "",
      email: "",
      age: "",
      password: "",
      hobby: "",
    });
  };

  return (
    <>
      <h2 style={{ textAlign: "center" }}>📝 Registration Form</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          margin: "30px auto",
          padding: "20px",
          border: "2px solid #ccc",
          borderRadius: "10px",
          background: "#f9f9f9",
        }}
      >
        {/* Name Field */}
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          value={formData.name}
          onChange={handleChange}
        />
        <br />

        {/* Email Field */}
        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          value={formData.email}
          onChange={handleChange}
        />
<br />
        {/* Age Field */}
        <label>Age:</label>
        <input
          type="number"
          name="age"
          placeholder="Enter your age"
          required
          min="10"
          value={formData.age}
          onChange={handleChange}
        />
        <br />

        {/* Password Field */}
        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          required
          value={formData.password}
          onChange={handleChange}
        />
        <br />

        {/* Hobby Field */}
        <label>Hobby:</label>
        <input
          type="text"
          name="hobby"
          placeholder="Enter your hobby"
          required
          value={formData.hobby}
          onChange={handleChange}
        />

        <button
          type="submit"
          style={{
            marginTop: "15px",
            background: "#007BFF",
            color: "white",
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
    
          Submit
        </button>
      </form>
    </>
  );
}


