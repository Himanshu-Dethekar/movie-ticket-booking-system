import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Grid, Button, Box, Typography } from "@mui/material";
import API from "../api/axios";
import Seat from "../components/Seat";

function Seats() {

  const { showId } = useParams();

  const [seats, setSeats] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {

    API.get(`/shows/${showId}/seats/`)
      .then(res => setSeats(res.data));

  }, [showId]);

  const toggleSeat = (id) => {

    if (selected.includes(id))
      setSelected(selected.filter(s => s !== id));
    else
      setSelected([...selected, id]);

  };

  const bookSeats = async () => {

    if (selected.length === 0) {
      alert("Please select at least one seat");
      return;
    }

    await API.post(`/shows/${showId}/book/`, {
      seat_ids: selected
    });

    alert("Booking Successful");

  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Select Your Seats
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>

        {seats.map(seat => (

          <Grid item key={seat.id}>
            <Seat
              seat={seat}
              selected={selected}
              toggleSeat={toggleSeat}
            />
          </Grid>

        ))}

      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography sx={{ mb: 2 }}>
          Selected Seats: {selected.length > 0 ? selected.join(", ") : "None"}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={bookSeats}
        >
          Book Seats ({selected.length})
        </Button>
      </Box>

    </Box>
  );
}

export default Seats;