import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LocalActivityIcon from '@mui/icons-material/LocalActivity';
import TheatersIcon from '@mui/icons-material/Theaters';

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
     navigate(`/movie/${movie.id}`);
  };

  const handleBookClick = (e) => {
     e.stopPropagation();
     navigate(`/movie/${movie.id}`);
  };

  return (
    <Card 
      onClick={handleCardClick}
      sx={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column",
        cursor: "pointer",
        borderRadius: '12px',
        bgcolor: 'background.paper',
        border: '1px solid transparent',
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "&:hover": {
          transform: "translateY(-6px) scale(1.02)",
          boxShadow: (theme) => theme.palette.mode === 'dark' ? "0 20px 30px rgba(0,0,0,0.4)" : "0 20px 30px rgba(0,0,0,0.15)",
          borderColor: 'rgba(244, 63, 94, 0.3)', // Subtle primary glow outline
        }
      }}
    >
      {/* Movie Image Area */}
      <Box
        sx={{
          height: 380,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f172a' : '#e2e8f0',
          backgroundImage: movie.poster ? `url(${movie.poster})` : (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Missing Poster Fallback graphics */}
        {!movie.poster && (
          <Box sx={{ textAlign: 'center', p: 3, zIndex: 1 }}>
            <TheatersIcon sx={{ fontSize: 60, color: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)', mb: 2 }} />
            <Typography variant="h6" color={(theme) => theme.palette.mode === 'dark' ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)"} fontWeight="bold" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
              {movie.title}
            </Typography>
          </Box>
        )}
        
        {/* Gradient shadow to pop the text below cleanly */}
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: 0, 
            width: '100%', 
            height: '80px',
            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
            zIndex: 1,
            pointerEvents: 'none'
          }}
        />

        {/* Rating/Votes Strip Overlay */}
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: 0, 
            width: '100%', 
            color: 'white',
            px: 2,
            pb: 1.5,
            pt: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 2,
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body1" fontWeight="bold" sx={{ color: '#fbbf24', mr: 0.5 }}>⭐</Typography>
            <Typography variant="body1" fontWeight="bold">{movie.rating || "N/A"}/10</Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#e2e8f0' }}>{movie.votes || 0} Votes</Typography>
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2.5, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5, lineHeight: 1.3, color: 'text.primary' }}>
          {movie.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, flexGrow: 1 }}>
          {movie.genre || "Action / Drama"}
        </Typography>

        {/* Persistent CTA Button */}
        <Button 
           variant="contained" 
           color="primary" 
           fullWidth
           startIcon={<LocalActivityIcon />}
           onClick={handleBookClick}
           sx={{ 
              mt: "auto",
              py: 1,
              fontWeight: 'bold',
              borderRadius: '8px',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              boxShadow: '0 4px 14px rgba(244, 63, 94, 0.4)'
           }}
        >
           Book Tickets
        </Button>
      </CardContent>
    </Card>
  );
}

export default MovieCard;