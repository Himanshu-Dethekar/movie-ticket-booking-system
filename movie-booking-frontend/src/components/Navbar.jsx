import { AppBar, Toolbar, Typography, Button, Box, InputBase, Container, Menu, MenuItem, IconButton, Paper, Avatar } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import MovieIcon from "@mui/icons-material/Movie";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import ClearIcon from '@mui/icons-material/Clear';
import { useContext, useState, useRef, useEffect } from "react";
import SideDrawer from './SideDrawer';
import { AuthContext } from "../context/AuthContext";
import { CityContext } from "../context/CityContext";
import { ThemeContext } from "../context/ThemeContext";
import { SearchContext } from "../context/SearchContext";

function Navbar() {
  const { user, logoutContext } = useContext(AuthContext);
  const { city, setIsCityModalOpen } = useContext(CityContext);
  const { mode, toggleTheme } = useContext(ThemeContext);
  const { movies, searchQuery, setSearchQuery } = useContext(SearchContext);
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const searchRef = useRef(null);

  const isDark = mode === 'dark';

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

  // Close dropdown when interacting anywhere outside the search container
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setDropdownOpen(value.trim() !== "");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setDropdownOpen(false);
    }
    if (e.key === "Enter") {
      setDropdownOpen(false);
      if (searchQuery.trim() !== "") {
        navigate("/");
      }
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setDropdownOpen(false);
  };

  const handleSelectMovie = (id) => {
    setDropdownOpen(false);
    navigate(`/movie/${id}`);
  };

  // Filter movies local logic for dropdown preview array
  const filteredNavMovies = searchQuery.trim() !== ""
    ? movies.filter((m) => m.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
    : [];

  return (
    <AppBar 
       position="sticky" 
       elevation={0}
       sx={{ 
          backgroundColor: isDark ? "rgba(11, 15, 25, 0.85)" : "rgba(255, 255, 255, 0.85)", 
          backdropFilter: "blur(12px)", 
          borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.05)",
          color: isDark ? "white" : "text.primary",
          zIndex: 1100
       }}
    >
      <Container maxWidth="lg">
        {/* Top Row */}
        <Toolbar disableGutters sx={{ minHeight: "72px", display: "flex", py: 1 }}>

          <Box 
             sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', transition: 'opacity 0.2s', '&:hover': { opacity: 0.8 } }} 
             onClick={() => navigate("/")}
          >
            <MovieIcon sx={{ mr: 1, fontSize: 36, color: 'primary.main' }} />
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 1, mr: { xs: 2, md: 5 }, color: isDark ? 'white' : 'text.primary' }}>
              MOVIE<Typography component="span" variant="h5" color="primary" fontWeight={800}>DEKHO</Typography>
            </Typography>
          </Box>

          <Box ref={searchRef} sx={{ position: 'relative', flexGrow: 1, display: { xs: "none", md: "block" }, maxWidth: "550px" }}>
            <Box sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.04)",
              border: isDark ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(0, 0, 0, 0.08)",
              borderRadius: "8px",
              px: 2,
              width: "100%",
              height: "44px",
              transition: "all 0.3s ease",
              "&:hover": {
                 backgroundColor: isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.08)",
                 borderColor: isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.15)",
              },
              "&:focus-within": {
                 backgroundColor: isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.04)",
                 borderColor: "primary.main",
                 boxShadow: "0 0 0 2px rgba(244, 63, 94, 0.2)"
              }
            }}>
              <SearchIcon sx={{ color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)", mr: 1 }} />
              <InputBase
                placeholder="Search for Movies... (Press Enter to view all)"
                sx={{ width: "100%", color: isDark ? "white" : "text.primary" }}
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onClick={() => { if(searchQuery.trim()!=='') setDropdownOpen(true); }}
              />
              {searchQuery && (
                <IconButton size="small" onClick={handleClearSearch} sx={{ color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)" }}>
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            {/* Smart Search Dropdown Autocomplete Area */}
            {dropdownOpen && (
              <Paper
                elevation={12}
                sx={{
                  position: "absolute",
                  top: "52px",
                  left: 0,
                  width: "100%",
                  maxHeight: "400px",
                  overflowY: "auto",
                  zIndex: 9999,
                  borderRadius: "8px",
                  bgcolor: isDark ? "#1e293b" : "#ffffff",
                  border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
                }}
              >
                {filteredNavMovies.length === 0 ? (
                  <Box sx={{ p: 3, textAlign: "center" }}>
                    <Typography color="text.secondary">No movies found matching "{searchQuery}"</Typography>
                  </Box>
                ) : (
                  filteredNavMovies.map((m) => (
                    <Box
                      key={m.id}
                      onClick={() => handleSelectMovie(m.id)}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        p: 1.5,
                        cursor: "pointer",
                        borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.05)",
                        "&:hover": {
                          bgcolor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                        },
                        "&:last-child": {
                          borderBottom: "none"
                        }
                      }}
                    >
                      <Avatar 
                        variant="rounded" 
                        src={m.poster} 
                        sx={{ width: 44, height: 60, mr: 2, bgcolor: isDark ? '#0f172a' : '#e2e8f0' }}
                      >
                         {!m.poster && <MovieIcon />}
                      </Avatar>
                      <Box>
                        <Typography variant="body1" fontWeight="bold" sx={{ color: isDark ? "white" : "text.primary" }}>
                          {m.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: isDark ? "#cbd5e1" : "text.secondary" }}>
                          {m.genre || "Action / Drama"}
                        </Typography>
                      </Box>
                    </Box>
                  ))
                )}
              </Paper>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", ml: "auto", gap: 1 }}>

            {/* Theme Toggle Button */}
            <IconButton 
               onClick={toggleTheme} 
               sx={{ 
                  color: isDark ? '#fbbf24' : '#64748b', 
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'rotate(15deg) scale(1.1)' }
               }}
            >
               {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            <Button
              color="inherit"
              onClick={() => setIsCityModalOpen(true)}
              endIcon={<KeyboardArrowDownIcon sx={{ color: isDark ? '#cbd5e1' : '#64748b' }} />}
              sx={{ textTransform: "none", px: 2, color: isDark ? '#f8fafc' : 'text.primary', fontWeight: 500 }}
            >
              {city || "Select City"}
            </Button>

            {user ? (
              <>
                <Button
                  onClick={handleMenuClick}
                  sx={{ 
                     textTransform: "none", 
                     fontWeight: 'bold', 
                     color: isDark ? 'white' : 'text.primary',
                     bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                     px: 2,
                     borderRadius: '8px',
                     '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)' }
                  }}
                >
                  Hi, {user.first_name || user.username}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  PaperProps={{
                     sx: {
                        mt: 1.5,
                        bgcolor: isDark ? '#1e293b' : '#ffffff',
                        color: isDark ? 'white' : 'text.primary',
                        border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                        boxShadow: isDark ? '0 8px 16px rgba(0,0,0,0.5)' : '0 8px 16px rgba(0,0,0,0.1)',
                        '& .MuiMenuItem-root': {
                           px: 3, py: 1.5,
                           '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)' }
                        }
                     }
                  }}
                >
                  <MenuItem component={Link} to="/my-bookings" onClick={handleMenuClose}>
                    My Bookings
                  </MenuItem>
                  <MenuItem onClick={handleLogout} sx={{ color: '#f43f5e' }}>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                  variant="outlined"
                  component={Link}
                  to="/register"
                  sx={{ 
                     textTransform: "none", 
                     px: 3, 
                     borderRadius: '8px',
                     fontWeight: 'bold',
                     borderColor: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)',
                     color: isDark ? 'white' : 'text.primary',
                     '&:hover': {
                        borderColor: isDark ? 'white' : 'black',
                        bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
                     }
                  }}
                >
                  Register
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  component={Link}
                  to="/login"
                  sx={{ 
                     textTransform: "none", 
                     px: 3, 
                     borderRadius: '8px',
                     fontWeight: 'bold',
                     boxShadow: '0 4px 14px rgba(244, 63, 94, 0.4)'
                  }}
                >
                  Login
                </Button>
              </Box>
            )}

            <IconButton 
               sx={{ ml: 1, display: "flex", color: isDark ? 'white' : 'text.primary' }}
               aria-label="menu"
               onClick={() => setDrawerOpen(true)}
            >
               <MenuIcon />
            </IconButton>
          </Box>

        </Toolbar>
      </Container>
      
      {/* Bottom Sub-Navigation Row */}
      <Box sx={{ 
         backgroundColor: isDark ? "rgba(15, 23, 42, 0.95)" : "rgba(241, 245, 249, 0.95)", 
         borderTop: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.05)",
         borderBottom: isDark ? "none" : "1px solid rgba(0,0,0,0.05)"
      }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: "44px", display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", gap: { xs: 2, md: 4 }, overflowX: "auto", py: 1,
              '&::-webkit-scrollbar': { display: 'none' }, msOverflowStyle: 'none', scrollbarWidth: 'none' 
            }}>
              <Typography component={Link} to="/" sx={{ color: isDark ? "#cbd5e1" : "#475569", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500, '&:hover': { color: isDark ? "white" : "black" } }}>Movies</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Stream</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Events</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Plays</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Sports</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Activities</Typography>
            </Box>
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4, py: 1 }}>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>ListYourShow</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Corporates</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Offers</Typography>
              <Typography sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "0.9rem", cursor: "pointer", transition: "color 0.2s", '&:hover': { color: isDark ? "white" : "black" } }}>Gift Cards</Typography>
            </Box>
          </Toolbar>
        </Container>
      </Box>
      <SideDrawer drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
    </AppBar>
  );
}

export default Navbar;