import { useState } from "react";
import { Box, Card, TextField, Button, Typography } from "@mui/material";
import API from "../api/axios";

function Login() {
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const login = async () => {
    try {
      const res = await API.post("/auth/login", data);

      localStorage.setItem("token", res.data.access);

      alert("Login success");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Card sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          Login
        </Typography>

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