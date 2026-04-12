import { useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Container, Paper, Divider } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

function BookingSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const routeState = location.state || {};
  const { 
    movieTitle = "N/A", 
    theatreName = "N/A", 
    city = "N/A", 
    showTime, 
    seatsPurchased = "N/A", 
    totalPrice = 0 
  } = routeState;

  const formatShowTime = (timeStr) => {
    if (!timeStr) return "N/A";
    const date = new Date(timeStr);
    return date.toLocaleString('en-US', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, pb: 6 }}>
      <Paper sx={{ p: 5, textAlign: 'center', borderRadius: 3, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        
        <CheckCircleOutlineIcon sx={{ fontSize: 80, color: '#4caf50', mb: 2 }} />
        
        <Typography variant="h4" fontWeight="bold" color="#4caf50" gutterBottom>
          Booking Confirmed!
        </Typography>
        
        <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
          Your tickets have been successfully booked. Have a great time!
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography color="textSecondary">Movie:</Typography>
            <Typography fontWeight="bold">{movieTitle}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography color="textSecondary">Theatre:</Typography>
            <Typography fontWeight="bold">{theatreName}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography color="textSecondary">City:</Typography>
            <Typography fontWeight="bold">{city}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography color="textSecondary">Time:</Typography>
            <Typography fontWeight="bold">{formatShowTime(showTime)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography color="textSecondary">Seats:</Typography>
            <Typography fontWeight="bold">{seatsPurchased}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, pt: 2, borderTop: '1px dashed #ccc' }}>
            <Typography variant="h6" fontWeight="bold">Total Paid:</Typography>
            <Typography variant="h6" fontWeight="bold" color="primary">₹{totalPrice}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="outlined" 
            fullWidth 
            onClick={() => navigate('/')}
            sx={{ py: 1.5 }}
          >
            Back to Home
          </Button>
          <Button 
            variant="contained" 
            color="primary" 
            fullWidth 
            onClick={() => navigate('/my-bookings')}
            sx={{ py: 1.5 }}
          >
            View Bookings
          </Button>
        </Box>

      </Paper>
    </Container>
  );
}

export default BookingSuccess;
