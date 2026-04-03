import { useState, useContext } from "react";
import { Box, Card, TextField, Button, Typography, Alert } from "@mui/material";
import API from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginContext } = useContext(AuthContext);
  const [data, setData] = useState({
    username: "", // This will hold either email or username
    password: "",
  });
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    try {
      const res = await API.post("/login/", data);

      loginContext(res.data.user, res.data.access, res.data.refresh);

      const origin = location.state?.from?.pathname || "/";
      navigate(origin, { replace: true });
    } catch (err) {
      setError("Invalid email/username or password.");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Card sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          Login
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth
          label="Email or Username"
          variant="outlined"
          margin="normal"
          value={data.username}
          onChange={(e) => setData({ ...data, username: e.target.value })}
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

        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
          onClick={login}
        >
          Login
        </Button>
      </Card>
    </Box>
  );
}

export default Login;