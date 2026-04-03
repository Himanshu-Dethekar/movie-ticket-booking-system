import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, Button, Typography, Box, Grid } from "@mui/material";
import API from "../api/axios";

function Shows() {

  const { movieId } = useParams();
  const [shows, setShows] = useState([]);

  useEffect(() => {

    API.get(`/shows?movie=${movieId}`)
      .then(res => setShows(res.data));

  }, [movieId]);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Available Shows
      </Typography>

      <Grid container spacing={3}>
        {shows.map(show => (

          <Grid item xs={12} sm={6} md={4} key={show.id}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>

              <CardContent sx={{ flexGrow: 1 }}>

                <Typography variant="h6" sx={{ mb: 2 }}>
                  Show Time
                </Typography>

                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  Start: {show.start_time}
                </Typography>

                <Button
                  fullWidth
                  component={Link}
                  to={`/seats/${show.id}`}
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                >
                  Select Seats
                </Button>

              </CardContent>

            </Card>
          </Grid>

        ))}
      </Grid>
    </Box>
  );
}

export default Shows;