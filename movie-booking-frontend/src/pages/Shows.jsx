import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Box, Paper, Button, Divider, Container, Chip, CircularProgress, Tooltip } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CircleIcon from "@mui/icons-material/Circle";
import API from "../api/axios";
import { CityContext } from "../context/CityContext";

const formatDateKey = (dateObj) => {
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
};

const getDisplayDate = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (formatDateKey(date) === formatDateKey(today)) return `${date.getDate()} ${date.toLocaleDateString("en-US", { month: "short" })}`;
  if (formatDateKey(date) === formatDateKey(tomorrow)) return `${date.getDate()} ${date.toLocaleDateString("en-US", { month: "short" })}`;
  
  return date.toLocaleDateString("en-US", { weekday: "short", day: "2-digit", month: "short" });
};

const getDayName = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (formatDateKey(date) === formatDateKey(today)) return "TODAY";
  if (formatDateKey(date) === formatDateKey(tomorrow)) return "TOM";
  
  return date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
};

const generateNext7Days = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(formatDateKey(d));
  }
  return dates;
};

function Shows() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { city } = useContext(CityContext);

  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch Movie details
    API.get(`/movies/${movieId}/`)
      .then(res => setMovie(res.data))
      .catch(err => console.error("Error fetching movie:", err));
  }, [movieId]);

  useEffect(() => {
    setLoading(true);
    let url = `/movies/${movieId}/shows/`;
    if (city) {
      url += `?city=${encodeURIComponent(city)}`;
    }

    API.get(url)
      .then(res => {
        const fetchedShows = res.data;
        setShows(fetchedShows);

        // Generate the next 7 days instead of extracting from backend shows
        const datesList = generateNext7Days();
        setAvailableDates(datesList);
        
        // Default to today if not already selected
        setSelectedDate(prev => prev || datesList[0]);
        
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching shows:", err);
        setLoading(false);
      });
  }, [movieId, city]);

  // Group shows by screen for the selected date
  const getGroupedShowsForSelectedDate = () => {
    const filteredShows = shows.filter(s => formatDateKey(new Date(s.show_time)) === selectedDate);
    const grouped = {};
    
    filteredShows.forEach(show => {
      const screenName = show.screen_name || `Screen ${show.screen}`;
      if (!grouped[screenName]) grouped[screenName] = [];
      grouped[screenName].push(show);
    });

    Object.keys(grouped).forEach(screen => {
      grouped[screen].sort((a, b) => new Date(a.show_time) - new Date(b.show_time));
    });

    return grouped;
  };

  const formatTime = (timeString) => {
    if (!timeString) return "N/A";
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleTimeClick = (show) => {
    // Navigate with state
    navigate(`/seats/${show.id}`, {
      state: {
        movieTitle: movie?.title,
        theatreName: show.screen_name || `Screen ${show.screen}`,
        showTime: show.show_time,
        city: city
      }
    });
  };

  const groupedShows = getGroupedShowsForSelectedDate();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 5 }}>
      {/* Movie Details Header */}
      <Box sx={{ bgcolor: "#333545", color: "white", py: 4, mb: 3 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            {movie?.title || "Loading Movie..."}
          </Typography>
          <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 2 }}>
            <Chip label={movie?.age_rating || "UA"} size="small" sx={{ color: "white", borderColor: "white", borderRadius: 1 }} variant="outlined" />
            <Chip label={movie?.genre || "Action/Drama"} size="small" sx={{ color: "white", borderColor: "white", borderRadius: 1 }} variant="outlined" />
          </Box>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center", color: "#ccc" }}>
            <Typography variant="body1">{movie?.language || "English"}</Typography>
            <CircleIcon sx={{ fontSize: 6 }} />
            <Typography variant="body1">{city || "Select a City"}</Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Date Selector */}
        {availableDates.length > 0 && (
          <Box sx={{ display: 'flex', gap: 2, mb: 4, overflowX: 'auto', pb: 1, "&::-webkit-scrollbar": { height: 6 }, "&::-webkit-scrollbar-thumb": { backgroundColor: "#ccc", borderRadius: 3 } }}>
            {availableDates.map(dateKey => {
              const isSelected = selectedDate === dateKey;
              return (
                <Button
                  key={dateKey}
                  onClick={() => setSelectedDate(dateKey)}
                  sx={{
                    minWidth: "60px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    bgcolor: isSelected ? "#f84464" : "transparent",
                    color: isSelected ? "white" : "#333",
                    p: 1.5,
                    borderRadius: 2,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: isSelected ? "#f84464" : "#e0e0e0"
                    }
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 'bold' }}>{getDayName(dateKey)}</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>{new Date(dateKey).getDate()}</Typography>
                  <Typography variant="caption">{new Date(dateKey).toLocaleDateString("en-US", { month: "short" })}</Typography>
                </Button>
              );
            })}
          </Box>
        )}

        <Divider sx={{ mb: 4 }} />

        {/* Legend */}
        <Box sx={{ display: 'flex', gap: 3, justifyContent: 'flex-end', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CircleIcon sx={{ fontSize: 10, color: '#4caf50' }} />
            <Typography variant="caption">Available</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CircleIcon sx={{ fontSize: 10, color: '#ff9800' }} />
            <Typography variant="caption">Fast Filling</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CircleIcon sx={{ fontSize: 10, color: '#e0e0e0' }} />
            <Typography variant="caption">Sold Out (N/A)</Typography>
          </Box>
        </Box>

        {/* Theatre Rows */}
{shows.length === 0 ? (
  <Box
    sx={{
      textAlign: "center",
      mt: 8,
      py: 8,
      px: 4,
      borderRadius: 3,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      backdropFilter: "blur(8px)",
    }}
  >
    <Typography variant="h5" sx={{ mb: 1, color: "white" }}>
      🎬 No Shows Available
    </Typography>
    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
      No shows currently available for {movie?.title} in {city || "your location"}.
    </Typography>
  </Box>
) : Object.keys(groupedShows).length === 0 ? (
  <Box
    sx={{
      textAlign: "center",
      mt: 8,
      py: 8,
      px: 4,
      borderRadius: 3,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      backdropFilter: "blur(8px)",
    }}
  >
    <Typography variant="h5" sx={{ mb: 1, color: "white" }}>
      🎬 No Shows Available
    </Typography>
    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
      No shows available on this date. Please select another date.
    </Typography>
  </Box>
        ) : (
          <Box>
            {Object.entries(groupedShows).map(([screenName, screenShows]) => (
              <Paper 
                key={screenName} 
                sx={{ 
                  mb: 2, 
                  py: 3,
                  px: 4, 
                  display: 'flex', 
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'flex-start', md: 'flex-start' },
                  boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
                  borderRadius: 2
                }}
              >
                {/* Left Column: Theatre Details */}
                <Box sx={{ width: { xs: '100%', md: '30%' }, mb: { xs: 2, md: 0 }, pr: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {screenName}: {city}
                    <Tooltip title="Cancellation not available for this theatre">
                      <InfoOutlinedIcon sx={{ fontSize: 16, color: "text.secondary", cursor: "pointer" }} />
                    </Tooltip>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                    M-Ticket • Food & Beverage
                  </Typography>
                </Box>

                {/* Right Column: Show Timings */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, width: { xs: '100%', md: '70%' } }}>
                  {screenShows.map((show, idx) => {
                    const isFastFilling = idx % 3 === 0; 
                    
                    return (
                      <Box key={show.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Button
                          variant="outlined"
                          onClick={() => handleTimeClick(show)}
                          sx={{
                            color: isFastFilling ? '#ff9800' : '#4caf50',
                            borderColor: isFastFilling ? '#ff9800' : '#4caf50',
                            px: 3,
                            py: 1,
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            "&:hover": {
                              backgroundColor: isFastFilling ? '#fff3e0' : '#e8f5e9',
                              borderColor: isFastFilling ? '#ff9800' : '#4caf50'
                            }
                          }}
                        >
                          {formatTime(show.show_time)}
                        </Button>
                        <Typography variant="caption" sx={{ mt: 0.5, color: "text.secondary", fontSize: '0.65rem' }}>
                          Dolby 7.1
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Paper>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default Shows;