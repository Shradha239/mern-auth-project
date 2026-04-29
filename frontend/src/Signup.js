import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      setMessage("Signup successful!");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.projectTitle}>MERN Auth Project</h1>
        <h2>Signup</h2>

        <form onSubmit={handleSignup} autoComplete="off">
  <input
    type="text"
    name="firstName"
    placeholder="First Name"
    value={form.firstName}
    onChange={handleChange}
    autoComplete="off"
    style={styles.input}
  />

  <input
    type="text"
    name="lastName"
    placeholder="Last Name"
    value={form.lastName}
    onChange={handleChange}
    autoComplete="off"
    style={styles.input}
  />

  <input
    type="email"
    name="email"
    placeholder="Enter Email"
    value={form.email}
    onChange={handleChange}
    autoComplete="off"
    style={styles.input}
  />

  <input
    type="password"
    name="password"
    placeholder="Enter Password"
    value={form.password}
    onChange={handleChange}
    autoComplete="new-password"
    style={styles.input}
  />

  <button type="submit" style={styles.button}>
    Signup
  </button>
</form>
        <p style={{ color: "red" }}>{message}</p>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ff7e5f, #feb47b)",
  },
  card: {
    background: "white",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    width: "350px",
    textAlign: "center",
  },
  projectTitle: {
    color: "#ff7e5f",
    marginBottom: "10px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#ff7e5f",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Signup;