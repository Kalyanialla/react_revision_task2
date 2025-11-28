import React from "react"; // ✅ Required to use JSX

// 💡 Reusable input field wrapper
const FormField = ({ label, children, error }) => {
  return (
    <div style={{ marginBottom: "15px", textAlign: "left" }}>
      <label style={{ fontWeight: "bold" }}>{label}</label> {/* 🏷️ Field label */}
      <div>{children}</div> {/* 🧩 This renders the child (input, button, etc.) */}
      {error && <p style={{ color: "red", margin: 0 }}>{error}</p>} {/* ⚠️ Show error */}
    </div>
  );
};

export default FormField; // ✅ Export it for use in RegistrationForm
