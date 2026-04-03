import { AppBar, Toolbar, Typography, Button, Box, InputBase, Container, Menu, MenuItem } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import MovieIcon from "@mui/icons-material/Movie";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from "@mui/icons-material/Menu";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CityContext } from "../context/CityContext";

function Navbar() {
  const { user, logoutContext } = useContext(AuthContext);
  const { city, setIsCityModalOpen } = useContext(CityContext);
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const handleLogout = () => {
    logoutContext();
    handleMenuClose();
    navigate("/");
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#333545", color: "white" }}>
      <Container maxWidth="lg">
        {/* Top Row */}
        <Toolbar disableGutters sx={{ minHeight: "64px", display: "flex" }}>

          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate("/")}>
            <MovieIcon sx={{ mr: 1, fontSize: 32 }} />
            <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: "1.4rem", mr: 4 }}>
              MOVIE DEKHO
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            <Box sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "white",
              borderRadius: "4px",
              px: 2,
              width: "100%",
              maxWidth: "500px",
              height: "40px"
            }}>
              <SearchIcon sx={{ color: "gray", mr: 1 }} />
              <InputBase
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                sx={{ width: "100%" }}
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", ml: "auto" }}>
            <Button
              color="inherit"
              onClick={() => setIsCityModalOpen(true)}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{ textTransform: "none", mr: 2 }}
            >
              {city || "Select City"}
            </Button>

            {user ? (
              <>
                <Button
                  color="inherit"
                  onClick={handleMenuClick}
                  sx={{ textTransform: "none", fontWeight: 'bold' }}
                >
                  Hi, {user.first_name || user.username}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem component={Link} to="/my-bookings" onClick={handleMenuClose}>
                    My Bookings
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                variant="contained"
                color="error"
                component={Link}
                to="/login"
                sx={{ textTransform: "none", px: 3 }}
              >
                Sign in
              </Button>
            )}

            <MenuIcon sx={{ ml: 2, display: { xs: "none", sm: "block" }, cursor: "pointer" }} />
          </Box>

        </Toolbar>
      </Container>

      {/* Bottom Row */}
      <Box sx={{ backgroundColor: "#222539", borderTop: "1px solid #444" }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: "40px", display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", gap: 3, pt: 1, pb: 1, overflowX: "auto" }}>
              <Typography component={Link} to="/" sx={{ color: "#ccc", textDecoration: "none", fontSize: "0.9rem", '&:hover': { color: "white" } }}>Movies</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Stream</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Events</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Plays</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Sports</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Activities</Typography>
            </Box>
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, pt: 1, pb: 1 }}>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>ListYourShow</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Corporates</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Offers</Typography>
              <Typography sx={{ color: "#ccc", fontSize: "0.9rem", cursor: "pointer", '&:hover': { color: "white" } }}>Gift Cards</Typography>
            </Box>
          </Toolbar>
        </Container>
      </Box>

    </AppBar>
  );
}

export default Navbar;