import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

function MovieCard({ movie }) {
  return (
    <Card 
      sx={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 12px 20px rgba(0,0,0,0.15)"
        }
      }}
    >

      <CardContent sx={{ flexGrow: 1 }}>

        <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
          {movie.title}
        </Typography>

        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
          {movie.description}
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Button
            component={Link}
            to={`/shows/${movie.id}`}
            variant="contained"
            color="primary"
            fullWidth
            endIcon={<PlayArrowIcon />}
          >
            View Shows
          </Button>
        </Box>

      </CardContent>

    </Card>
  );
}

export default MovieCard;