import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Box, Paper, Button, Divider, Container } from "@mui/material";
import API from "../api/axios";
import { CityContext } from "../context/CityContext";

// --- Grouping Helper Function ---
// This function takes a flat list of shows and groups them into an object
// mapping the screen name to an array of show objects. It also sorts the shows
// chronologically for better user experience.
const groupShowsByScreen = (showsList) => {
  const grouped = {};
  showsList.forEach((show) => {
    // Fallback to "Screen {ID}" if screen_name isn't populated
    const screenName = show.screen_name || `Screen ${show.screen}`;
    
    if (!grouped[screenName]) {
      grouped[screenName] = [];
    }
    grouped[screenName].push(show);
  });

  // Sort timings sequentially for each screen
  Object.keys(grouped).forEach(screen => {
    grouped[screen].sort((a, b) => new Date(a.show_time) - new Date(b.show_time));
  });

  return grouped;
};

function Shows() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [groupedShows, setGroupedShows] = useState({});
  const { city } = useContext(CityContext);

  useEffect(() => {
    let url = `/movies/${movieId}/shows/`;
    if (city) {
      url += `?city=${encodeURIComponent(city)}`;
    }

    API.get(url)
      .then(res => {
        const grouped = groupShowsByScreen(res.data);
        setGroupedShows(grouped);
      })
      .catch(err => console.error("Error fetching shows:", err));

  }, [movieId, city]);

  const formatTime = (timeString) => {
    if (!timeString) return "N/A";
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleTimeClick = (showId) => {
    navigate(`/seats/${showId}`);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
        Shows in {city || "Select a City"}
      </Typography>

      {Object.keys(groupedShows).length === 0 ? (
        <Typography color="textSecondary" sx={{ mt: 4 }}>
          No shows currently available for this movie in your location.
        </Typography>
      ) : (
        <Box sx={{ mt: 4 }}>
          {Object.entries(groupedShows).map(([screenName, screenShows]) => (
            <Paper 
              key={screenName} 
              sx={{ 
                mb: 3, 
                p: { xs: 2, md: 3 }, 
                display: 'flex', 
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                border: "1px solid #f0f0f0"
              }}
            >
              {/* Left Column: Theatre Details */}
              <Box sx={{ minWidth: "250px", mb: { xs: 2, md: 0 }, mr: { md: 4 } }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {screenName}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  M-Ticket • Food & Beverage
                </Typography>
              </Box>

              {/* Middle Divider only on desktop */}
              <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, mr: 4 }} />

              {/* Right Column: Show Timings */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, flexGrow: 1 }}>
                {screenShows.map(show => (
                  <Button
                    key={show.id}
                    variant="outlined"
                    color="success"
                    onClick={() => handleTimeClick(show.id)}
                    sx={{
                      p: 1,
                      px: 2,
                      minWidth: "100px",
                      borderRadius: 1,
                      borderColor: '#4caf50',
                      color: '#4caf50',
                      '&:hover': {
                        backgroundColor: '#e8f5e9'
                      }
                    }}
                  >
                    {formatTime(show.show_time)}
                  </Button>
                ))}
              </Box>
            </Paper>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Shows;