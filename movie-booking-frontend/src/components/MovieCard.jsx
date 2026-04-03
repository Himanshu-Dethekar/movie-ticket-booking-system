import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

function MovieCard({ movie }) {
  return (
    <Card 
      onClick={() => window.location.href = `/movie/${movie.id}`}
      sx={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 12px 20px rgba(0,0,0,0.15)"
        }
      }}
    >
      {/* Movie Image Area */}
      <Box
        sx={{
          height: 380,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#e0e0e0',
          backgroundImage: movie.poster ? `url(${movie.poster})` : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {!movie.poster && (
          <Typography variant="h5" color="textSecondary">No Image</Typography>
        )}
        
        {/* Rating/Votes Strip Overlay */}
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: 0, 
            width: '100%', 
            bgcolor: 'rgba(0,0,0,0.7)', 
            color: 'white',
            p: 1,
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Typography variant="body2" fontWeight="bold">⭐ {movie.rating}/10</Typography>
          <Typography variant="body2">{movie.votes} Votes</Typography>
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
          {movie.title}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {movie.genre}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default MovieCard;