import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Grid, Alert } from "@mui/material";
import API from "../api/axios";

function MyBookings() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    API.get("/my-bookings/")
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>
        My Bookings
      </Typography>

      {bookings.length === 0 ? (
        <Alert severity="info">No bookings found. Start booking!</Alert>
      ) : (
        <Grid container spacing={3}>
          {bookings.map(b => (

            <Grid item xs={12} sm={6} md={4} key={b.id}>
              <Card>

                <CardContent>

                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Booking #{b.id}
                  </Typography>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    Show: {b.show}
                  </Typography>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    Booked At: {new Date(b.booked_at).toLocaleDateString()}
                  </Typography>

                  <Typography variant="body1" sx={{ mt: 2, fontWeight: "bold" }}>
                    Seats: {b.seats?.join(", ") || "N/A"}
                  </Typography>

                </CardContent>

              </Card>
            </Grid>

          ))}
        </Grid>
      )}
    </Box>
  );
}

export default MyBookings;