import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Box, Typography, Button, Container, Divider, Paper, CircularProgress, Alert } from "@mui/material";
import API from "../api/axios";

// Price per seat
const TICKET_PRICE = 150;

function Seats() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Fallback state if user visits page directly instead of through Shows page
  const routeState = location.state || {};
  const { 
    movieTitle = "Movie", 
    theatreName = "Theatre", 
    showTime, 
    city = "City" 
  } = routeState;

  const [groupedSeats, setGroupedSeats] = useState({});
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get(`/shows/${showId}/seats/`)
      .then(res => {
        const seatsData = res.data;
        // Group seats by row (e.g. { 'A': [seat1, seat2], 'B': [seat3, seat4] })
        const grouped = {};
        seatsData.forEach(seat => {
          if (!grouped[seat.row]) {
            grouped[seat.row] = [];
          }
          grouped[seat.row].push(seat);
        });

        // Ensure seats are sorted by number within each row
        Object.keys(grouped).forEach(row => {
          grouped[row].sort((a, b) => a.number - b.number);
        });

        setGroupedSeats(grouped);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching seats:", err);
        setError("Failed to load seats. Please try again.");
        setLoading(false);
      });
  }, [showId]);

  const toggleSeat = (seat) => {
    if (seat.is_booked) return;

    const isSelected = selectedSeats.some(s => s.id === seat.id);
    
    if (isSelected) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const bookSeats = async () => {
    if (selectedSeats.length === 0) {
      setError("Please select at least one seat.");
      return;
    }

    setBookingLoading(true);
    setError(null);

    const seatIds = selectedSeats.map(s => s.id);

    try {
      // The API expects { seat_ids: [...] } based on views.py
      await API.post(`/shows/${showId}/book/`, {
        seat_ids: seatIds,
        seats: seatIds // Passing both just in case backend was modified to expect 'seats'
      });

      // Navigation to Success Page
      navigate('/booking-success', {
        state: {
          movieTitle,
          theatreName,
          city,
          showTime: showTime,
          seatsPurchased: selectedSeats.map(s => `${s.row}${s.number}`).join(", "),
          totalPrice: selectedSeats.length * TICKET_PRICE
        }
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Booking failed. Seats might have been taken.");
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const formatShowTime = (timeStr) => {
    if (!timeStr) return "N/A";
    const date = new Date(timeStr);
    return date.toLocaleString('en-US', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' });
  };

  return (
    <Container maxWidth="lg" sx={{ pb: 6, mt: 2 }}>
      
      {/* Header Info */}
      <Box sx={{ mb: 4, textAlign: { xs: 'left', md: 'center' } }}>
        <Typography variant="h4" fontWeight="bold">{movieTitle}</Typography>
        <Typography variant="subtitle1" color="textSecondary">
          {theatreName} | {city} | {formatShowTime(showTime)}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
        
        {/* Left Side: Seat Layout */}
        <Paper sx={{ flex: 2, p: 4, borderRadius: 2, overflowX: 'auto', backgroundColor: '#fff' }}>
          <Box sx={{ minWidth: 600 }}>
            {/* Screen layout indicator */}
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Box sx={{ 
                height: 40, 
                backgroundColor: '#e0e0e0', 
                clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)',
                mb: 1
              }} />
              <Typography variant="caption" color="textSecondary" sx={{ letterSpacing: 4 }}>
                All eyes this way please
              </Typography>
            </Box>

            {/* Seat Grid */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
              {Object.keys(groupedSeats).sort().map(rowName => (
                <Box key={rowName} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography sx={{ width: 20, fontWeight: 'bold', color: 'text.secondary' }}>
                    {rowName}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    {groupedSeats[rowName].map(seat => {
                      const isSelected = selectedSeats.some(s => s.id === seat.id);
                      const isBooked = seat.is_booked;

                      return (
                        <Box
                          key={seat.id}
                          onClick={() => toggleSeat(seat)}
                          sx={{
                            width: 32,
                            height: 32,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            border: '1px solid',
                            borderRadius: '4px',
                            cursor: isBooked ? 'not-allowed' : 'pointer',
                            backgroundColor: isBooked 
                              ? '#e0e0e0' 
                              : isSelected 
                                ? '#4caf50' 
                                : 'transparent',
                            borderColor: isBooked 
                              ? '#e0e0e0' 
                              : isSelected 
                                ? '#4caf50' 
                                : '#4caf50',
                            color: isSelected ? '#fff' : (isBooked ? '#9e9e9e' : '#4caf50'),
                            transition: 'all 0.2s',
                            "&:hover": {
                              backgroundColor: !isBooked && !isSelected ? '#e8f5e9' : undefined
                            }
                          }}
                        >
                          <Typography variant="caption" sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}>
                            {seat.number}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </Box>
            
            {/* Legend */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mt: 6, pt: 3, borderTop: '1px solid #f0f0f0' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 16, height: 16, border: '1px solid #4caf50', borderRadius: 0.5 }} />
                <Typography variant="caption">Available</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 16, height: 16, backgroundColor: '#4caf50', borderRadius: 0.5 }} />
                <Typography variant="caption">Selected</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 16, height: 16, backgroundColor: '#e0e0e0', borderRadius: 0.5 }} />
                <Typography variant="caption">Booked</Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        {/* Right Side: Booking Summary */}
        <Paper sx={{ flex: 1, p: 4, borderRadius: 2, height: 'fit-content' }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Booking Summary
          </Typography>
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography color="textSecondary">Selected Seats:</Typography>
            <Typography fontWeight="bold">
              {selectedSeats.length > 0 
                ? selectedSeats.map(s => `${s.row}${s.number}`).join(", ") 
                : "None"}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography color="textSecondary">Price per seat:</Typography>
            <Typography>₹{TICKET_PRICE}</Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
            <Typography variant="h6" fontWeight="bold">Total Amount:</Typography>
            <Typography variant="h6" fontWeight="bold" color="primary">
              ₹{selectedSeats.length * TICKET_PRICE}
            </Typography>
          </Box>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={selectedSeats.length === 0 || bookingLoading}
            onClick={bookSeats}
            sx={{ py: 1.5, fontWeight: 'bold' }}
          >
            {bookingLoading ? <CircularProgress size={24} color="inherit" /> : "Proceed to Pay"}
          </Button>
        </Paper>

      </Box>
    </Container>
  );
}

export default Seats;