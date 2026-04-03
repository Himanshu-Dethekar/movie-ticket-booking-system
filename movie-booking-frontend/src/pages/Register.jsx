import { useState } from "react";
import { Box, Card, TextField, Button, Typography, Alert } from "@mui/material";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");

  const register = async () => {
    setError("");
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const nameParts = data.fullName.trim().split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    try {
      await API.post("/signup/", {
        username: data.username,
        email: data.email,
        first_name: firstName,
        last_name: lastName,
        password: data.password,
        confirm_password: data.confirmPassword
      });
      alert("User created successfully! Please login.");
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.data) {
        const errors = Object.values(err.response.data).flat().join(" ");
        setError(errors || "Registration failed. Please try again.");
      } else {
        setError("Registration failed. Please try again.");
      }
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Card sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          Register
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth
          label="Full Name"
          variant="outlined"
          margin="normal"
          value={data.fullName}
          onChange={(e) => setData({ ...data, fullName: e.target.value })}
        />

        <TextField
          fullWidth
          label="Username"
          variant="outlined"
          margin="normal"
          value={data.username}
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />

        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <TextField
          fullWidth
          label="Confirm Password"
          type="password"
          variant="outlined"
          margin="normal"
          value={data.confirmPassword}
          onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
        />

        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
          onClick={register}
        >
          Register
        </Button>
      </Card>
    </Box>
  );
}

export default Register;