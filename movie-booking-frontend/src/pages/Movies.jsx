import { useContext, useEffect, useState } from "react";
import { Grid, Box, Typography, CircularProgress, Container, Button, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LocalActivityIcon from '@mui/icons-material/LocalActivity';
import InfoIcon from '@mui/icons-material/Info';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import MovieCard from "../components/MovieCard";
import { SearchContext } from "../context/SearchContext";

function CarouselHero({ movies }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 6 seconds
  useEffect(() => {
     if (movies.length <= 1) return;
     const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % movies.length);
     }, 6000);
     return () => clearInterval(interval);
  }, [movies.length]);

  if (!movies || movies.length === 0) return null;

  const currentMovie = movies[currentIndex];
  // Fallback gradient if no poster
  const heroImage = currentMovie.backdrop || currentMovie.poster || 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)';

  const handlePrev = () => {
      setCurrentIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };
  const handleNext = () => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  return (
      <Box 
         sx={{ 
            position: 'relative', 
            width: '100%', 
            height: { xs: '300px', md: '500px' }, 
            borderRadius: '16px',
            overflow: 'hidden',
            mb: 5,
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            // Render the background properly
            backgroundImage: heroImage.startsWith('http') || heroImage.startsWith('/') ? `url(${heroImage})` : heroImage,
            backgroundSize: 'cover',
            backgroundPosition: 'center top'
         }}
      >
         {/* Gradient Overlays for Cinematic Dark Contrast */}
         <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(11, 15, 25, 1) 0%, rgba(11, 15, 25, 0.4) 50%, rgba(11, 15, 25, 0) 100%)', zIndex: 1 }} />
         <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(11, 15, 25, 1) 0%, rgba(11, 15, 25, 0) 100%)', zIndex: 1 }} />

         {/* Content Area */}
         <Box 
            sx={{ 
               position: 'absolute', 
               bottom: 0, 
               left: 0, 
               p: { xs: 3, md: 6 }, 
               zIndex: 2,
               maxWidth: { xs: '100%', md: '60%' }
            }}
         >
            <Typography variant="h3" fontWeight={900} sx={{ color: 'white', mb: 1, textShadow: '0 2px 10px rgba(0,0,0,0.8)', fontSize: { xs: '2rem', md: '3.5rem' } }}>
               {currentMovie.title}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#cbd5e1', mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
               <span>⭐ {currentMovie.rating || 'N/A'}/10</span>
               <span>•</span>
               <span>{currentMovie.genre || 'Action / Drama'}</span>
            </Typography>

            <Box sx={{ display: 'flex', gap: 2 }}>
               <Button 
                  variant="contained" 
                  color="primary" 
                  size="large"
                  startIcon={<LocalActivityIcon />}
                  onClick={() => navigate(`/movie/${currentMovie.id}`)}
                  sx={{ px: 4, py: 1.5, borderRadius: '8px', fontWeight: 'bold' }}
               >
                  Book Tickets
               </Button>
               <Button 
                  variant="outlined" 
                  size="large"
                  startIcon={<InfoIcon />}
                  sx={{ 
                     color: 'white', 
                     borderColor: 'rgba(255,255,255,0.5)', 
                     px: 3, 
                     borderRadius: '8px',
                     '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } 
                  }}
                  onClick={() => navigate(`/movie/${currentMovie.id}`)}
               >
                  More Info
               </Button>
            </Box>
         </Box>

         {/* Manual Controls */}
         {movies.length > 1 && (
            <>
               <IconButton 
                  onClick={handlePrev}
                  sx={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', zIndex: 3, color: 'white', bgcolor: 'rgba(0,0,0,0.5)', '&:hover': { bgcolor: 'primary.main' } }}
               >
                  <ArrowBackIosNewIcon />
               </IconButton>
               <IconButton 
                  onClick={handleNext}
                  sx={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', zIndex: 3, color: 'white', bgcolor: 'rgba(0,0,0,0.5)', '&:hover': { bgcolor: 'primary.main' } }}
               >
                  <ArrowForwardIosIcon />
               </IconButton>
               
               {/* Dot Indicators */}
               <Box sx={{ position: 'absolute', bottom: 24, right: 32, display: 'flex', gap: 1, zIndex: 3 }}>
                  {movies.map((_, i) => (
                     <Box 
                        key={i} 
                        onClick={() => setCurrentIndex(i)}
                        sx={{ 
                           width: i === currentIndex ? 24 : 8, 
                           height: 8, 
                           borderRadius: 4, 
                           bgcolor: i === currentIndex ? 'primary.main' : 'rgba(255,255,255,0.4)',
                           transition: 'all 0.3s ease',
                           cursor: 'pointer'
                        }} 
                     />
                  ))}
               </Box>
            </>
         )}
      </Box>
  );
}

function Movies() {
  const { movies, loadingMovies, searchQuery } = useContext(SearchContext);

  if (loadingMovies) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Filter movies down using the global search context query parameter safely ignoring cases
  const filteredMovies = searchQuery.trim() !== ""
    ? movies.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
    : movies;

  // Get Top 3 highest rated/latest movies for dynamic hero (slice the original movies array, not the filtered one)
  const heroMovies = movies.slice(0, 3);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      
      {/* 1. Cinematic Rotating Hero Slider (Suppressed if search is active) */}
      {!searchQuery.trim() && <CarouselHero movies={heroMovies} />}

      {/* 2. Grid Section Header */}
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 900, color: 'text.primary', display: 'flex', alignItems: 'center' }}>
         {searchQuery.trim() ? `Search Results for "${searchQuery}"` : "Recommended Shows"}
         <Box sx={{ ml: 2, height: '4px', width: '40px', bgcolor: 'primary.main', borderRadius: 2 }} />
      </Typography>

      {/* 3. Grid Renders */}
      {filteredMovies.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
           <Typography variant="h6" color="text.secondary">No movies found matching "{searchQuery}"</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredMovies.map(movie => (
            <Grid item xs={12} sm={6} md={3} key={movie.id}>
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Movies;