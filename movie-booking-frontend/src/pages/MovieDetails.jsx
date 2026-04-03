import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Container, Grid, Paper, CircularProgress, Chip } from "@mui/material";
import API from "../api/axios";

function MovieDetails() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/movies/${movieId}/`)
      .then(res => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [movieId]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!movie) {
    return <Typography variant="h5" sx={{ mt: 5, textAlign: "center" }}>Movie not found</Typography>;
  }

  // Formatting helpers
  const formatDuration = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  const getReleaseYear = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).getFullYear();
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* Cinematic Banner Section */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: "500px",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#1a1a1a",
          backgroundImage: movie.backdrop ? `url(${movie.backdrop})` : "none",
          display: "flex",
          alignItems: "center"
        }}
      >
        {/* Dark Gradient Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(90deg, #1A1A1A 24%, rgba(26,26,26,0.85) 50%, rgba(26,26,26,0.04) 100%)"
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: 4 }}>
          <Grid container spacing={4}>
            {/* Left: Poster */}
            <Grid item xs={12} sm={4} md={3}>
              <Paper 
                elevation={6} 
                sx={{ 
                  borderRadius: 3, 
                  overflow: "hidden",
                  width: "100%",
                  pt: "148%", // 2:3 aspect ratio approx
                  position: "relative",
                  bgcolor: "#333"
                }}
              >
                {movie.poster ? (
                  <img 
                    src={movie.poster} 
                    alt={movie.title}
                    style={{ position: "absolute", top: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <Box sx={{ position: "absolute", top: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography color="white">No Poster</Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            {/* Right: Meta Details */}
            <Grid item xs={12} sm={8} md={9} sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Typography variant="h3" fontWeight="bold" color="white" gutterBottom>
                {movie.title}
              </Typography>

              {/* Rating Box */}
              <Box sx={{ display: "flex", alignItems: "center", bgcolor: "#333", borderRadius: 2, p: 2, width: "fit-content", mb: 3 }}>
                <Typography variant="h5" color="white" fontWeight="bold" sx={{ mr: 1 }}>
                  ⭐ {movie.rating}/10
                </Typography>
                <Typography variant="subtitle2" color="gray">
                  ({movie.votes} Votes)
                </Typography>
              </Box>

              {/* Badges / Chips Row */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                <Chip label={movie.age_rating} sx={{ bgcolor: "rgba(255,255,255,0.8)", fontWeight: "bold" }} />
                <Chip label={movie.language} sx={{ bgcolor: "rgba(255,255,255,0.8)" }} />
                <Chip label={formatDuration(movie.duration_minutes)} sx={{ bgcolor: "rgba(255,255,255,0.8)" }} />
                <Chip label={movie.genre} sx={{ bgcolor: "rgba(255,255,255,0.8)" }} />
                <Chip label={getReleaseYear(movie.release_date)} sx={{ bgcolor: "rgba(255,255,255,0.8)" }} />
              </Box>

              {/* Book Action */}
              <Box sx={{ mt: 2 }}>
                <Button 
                  variant="contained" 
                  color="error" 
                  size="large"
                  onClick={() => navigate(`/shows/${movie.id}`)}
                  sx={{ px: 8, py: 1.5, fontSize: "1.1rem", borderRadius: 2, textTransform: "none" }}
                >
                  Book Tickets
                </Button>
              </Box>

            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Description Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          About the movie
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ maxWidth: "800px", lineHeight: 1.8 }}>
          {movie.description}
        </Typography>
      </Container>

    </Box>
  );
}

export default MovieDetails;
