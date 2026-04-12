import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Grid, Alert, Button, CircularProgress, Container, Divider, Paper } from "@mui/material";
import API from "../api/axios";

// Match the ticket price logic in Seats for display calculation
const TICKET_PRICE = 150;

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = () => {
    setLoading(true);
    API.get("/my-bookings/")
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to load bookings");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    const isConfirmed = window.confirm("Are you sure you want to cancel this booking? The seats will be freed immediately.");
    if (!isConfirmed) return;

    try {
      await API.post(`/bookings/${bookingId}/cancel/`);
      // Update UI immediately by removing the cancelled booking
      setBookings(prev => prev.filter(b => b.id !== bookingId));
      alert("Booking cancelled successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to cancel booking. It might already be cancelled.");
    }
  };

  const formatShowTime = (timeStr) => {
    if (!timeStr) return "N/A";
    const date = new Date(timeStr);
    return date.toLocaleString('en-US', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        My Bookings
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

      {bookings.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: '#fff', borderRadius: 2 }}>
           <Typography variant="h6" color="textSecondary">No bookings found. Start booking your favorite movies!</Typography>
        </Paper>
      ) : (
        <Grid container spacing={4}>
          {bookings.map(b => (
            <Grid item xs={12} md={6} key={b.id}>
              <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                
                <Box sx={{ backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#222539' : '#e2e8f0', color: (theme) => theme.palette.mode === 'dark' ? 'white' : 'text.primary', p: 2 }}>
                   <Typography variant="h6" fontWeight="bold">{b.movie_title || "Unknown Movie"}</Typography>
                   <Typography variant="caption" sx={{ color: (theme) => theme.palette.mode === 'dark' ? '#ccc' : 'text.secondary' }}>Booking ID: #{b.id}</Typography>
                </Box>

                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography color="textSecondary" variant="body2">Location:</Typography>
                    <Typography fontWeight="bold" variant="body2">{b.screen_name} | {b.city}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography color="textSecondary" variant="body2">Date & Time:</Typography>
                    <Typography fontWeight="bold" variant="body2">{formatShowTime(b.show_time)}</Typography>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography color="textSecondary" variant="body2">Seats ({b.seats_details?.length || 0}):</Typography>
                    <Typography fontWeight="bold" color="primary" variant="body2">
                      {b.seats_details ? b.seats_details.map(s => `${s.row}${s.number}`).join(", ") : "N/A"}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography color="textSecondary" variant="body2">Total Paid:</Typography>
                    <Typography fontWeight="bold" variant="body2">
                      ₹{(b.seats_details?.length || 0) * TICKET_PRICE}
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{ color: '#999', display: 'block', mt: 2 }}>
                    Booked on: {new Date(b.booked_at).toLocaleDateString()}
                  </Typography>

                </CardContent>

                <Box sx={{ p: 2, borderTop: '1px solid #f0f0f0' }}>
                   <Button 
                     variant="outlined" 
                     color="error" 
                     fullWidth
                     onClick={() => handleCancel(b.id)}
                   >
                     Cancel Booking
                   </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default MyBookings;