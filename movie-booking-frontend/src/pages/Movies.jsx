import { useEffect, useState } from "react";
import { Grid, Box, Typography, CircularProgress, Container } from "@mui/material";
import API from "../api/axios";
import MovieCard from "../components/MovieCard";

function Movies() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    API.get("/movies/")
      .then(res => {
        setMovies(res.data);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Now Showing
      </Typography>

      {movies.length === 0 ? (
        <Typography color="textSecondary">No movies available</Typography>
      ) : (
        <Grid container spacing={3}>

          {movies.map(movie => (

            <Grid item xs={12} sm={6} md={4} key={movie.id}>
              <MovieCard movie={movie} />
            </Grid>

          ))}

        </Grid>
      )}
    </Container>
  );
}

export default Movies;