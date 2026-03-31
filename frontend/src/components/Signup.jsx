import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.jpeg"; // ✅ SAME BG

function Signup() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    mobileNumber: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (roleType) => {

    try {

      const payload = {
        ...user,
        role: roleType
      };

      await API.post("/signup", payload);

      alert(roleType + " account created successfully");

      navigate("/login"); // ✅ FIXED

    } catch (error) {
      alert("Error creating account");
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h2 style={styles.title}>Signup ✍️</h2>

        <input
          name="username"
          placeholder="Username"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="mobileNumber"
          placeholder="Mobile Number"
          style={styles.input}
          onChange={handleChange}
        />

        <button
          style={styles.customerBtn}
          onClick={() => handleSubmit("customer")}
        >
          Signup as Customer 🍔
        </button>

        <button
          style={styles.adminBtn}
          onClick={() => handleSubmit("admin")}
        >
          Signup as Admin 👨‍💼
        </button>

        <p style={styles.text}>
          Already a member?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${logo})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
    width: "320px",
    textAlign: "center"
  },

  title: {
    marginBottom: "20px",
    color: "white"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none"
  },

  customerBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  adminBtn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#333",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  text: {
    marginTop: "15px",
    fontSize: "14px",
    color: "white"
  },

  link: {
    color: "#ff4d4d",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Signup;