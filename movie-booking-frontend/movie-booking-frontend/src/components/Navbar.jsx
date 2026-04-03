import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import MovieIcon from "@mui/icons-material/Movie";

function Navbar() {
  return (
    <AppBar position="static" sx={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <Toolbar>

        <MovieIcon sx={{ mr: 2, fontSize: 28 }} />
        <Typography 
          variant="h6" 
          sx={{ flexGrow: 1, fontWeight: "bold", fontSize: "1.3rem" }}
        >
          Movie Booking
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            sx={{ 
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
            }}
          >
            Movies
          </Button>

          <Button 
            color="inherit" 
            component={Link} 
            to="/my-bookings"
            sx={{ 
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
            }}
          >
            My Bookings
          </Button>

          <Button 
            color="inherit" 
            component={Link} 
            to="/register"
            sx={{ 
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
            }}
          >
            Register
          </Button>

          <Button 
            color="inherit" 
            component={Link} 
            to="/login"
            sx={{ 
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
            }}
          >
            Login
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;