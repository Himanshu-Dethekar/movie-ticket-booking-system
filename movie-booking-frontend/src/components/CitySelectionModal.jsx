import { useContext, useState } from "react";
import { Dialog, DialogTitle, DialogContent, Typography, TextField, Button, Grid, IconButton, Box, CircularProgress, Alert } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import CloseIcon from "@mui/icons-material/Close";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import { CityContext } from "../context/CityContext";

const POPULAR_CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Pune", 
  "Kolkata", "Ahmedabad", "Nagpur", "Jaipur", "Lucknow", "Indore", 
  "Bhopal", "Surat", "Chandigarh", "Patna", "Kochi", "Visakhapatnam", 
  "Coimbatore", "Nashik", "Vadodara", "Noida", "Gurugram", "Mysuru", "Goa"
];

function CitySelectionModal() {
  const { isCityModalOpen, setIsCityModalOpen, changeCity, city } = useContext(CityContext);
  const [search, setSearch] = useState("");
  const [detecting, setDetecting] = useState(false);
  const [locError, setLocError] = useState(null);

  const handleClose = () => {
    // If a city exists globally, allow closing. Otherwise force them to pick.
    if (city) {
      setIsCityModalOpen(false);
      setSearch("");
      setLocError(null);
    }
  };

  const handleSelectCity = (cityName) => {
    // Basic validation before mutating context
    if(cityName.trim().length > 0) {
       changeCity(cityName.trim());
       setSearch("");
       setLocError(null);
    }
  };

  const handleDetectLocation = () => {
    setDetecting(true);
    setLocError(null);

    if (!navigator.geolocation) {
      setLocError("Geolocation is not supported by your browser");
      setDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;
          const response = await fetch(url);
          const data = await response.json();
          
          if (data && data.address) {
            const addr = data.address;
            const detectedCity = addr.city || addr.town || addr.state_district || addr.county || addr.state;
            
            if (detectedCity) {
              handleSelectCity(detectedCity);
            } else {
              setLocError("Could not confidently detect a city name from your location.");
            }
          } else {
            setLocError("Could not retrieve location details at this time.");
          }
        } catch (err) {
          setLocError("Failed to safely connect to location services.");
        }
        setDetecting(false);
      },
      (err) => {
        setLocError("Location access denied or unavailable.");
        setDetecting(false);
      },
      { timeout: 10000 }
    );
  };

  const handleKeyDown = (e) => {
     if (e.key === 'Enter' && search.trim().length > 0) {
        handleSelectCity(search);
     }
  };

  const filteredCities = POPULAR_CITIES.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  return (
    <Dialog open={isCityModalOpen} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'center' }}>
        <Typography variant="h6" fontWeight="bold">
          Pick a Region
        </Typography>
        {city && (
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>
      
      <DialogContent dividers sx={{ pb: 5 }}>
        
        {locError && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setLocError(null)}>
            {locError}
          </Alert>
        )}

        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search for your city (Press Enter to apply custom city)"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: "gray", mr: 1 }} />
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Button 
            variant="text" 
            color="error" 
            startIcon={detecting ? <CircularProgress size={20} color="error" /> : <MyLocationIcon />}
            onClick={handleDetectLocation}
            disabled={detecting}
            sx={{ py: 1, px: 3, fontSize: '1rem', textTransform: 'none' }}
          >
            {detecting ? "Detecting your location..." : "Detect my location"}
          </Button>
        </Box>

        <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 3, textAlign: 'center' }}>
          Popular Cities
        </Typography>

        {filteredCities.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 5 }}>
             <Typography color="textSecondary" sx={{ mb: 2 }}>No popular cities match "{search}"</Typography>
             <Button 
                variant="outlined" 
                color="primary"
                startIcon={<LocationCityIcon />}
                onClick={() => handleSelectCity(search)}
             >
                Use "{search}" as my city
             </Button>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {filteredCities.map((c) => (
              <Grid item xs={6} sm={4} md={2.4} key={c}>
                <Box 
                  onClick={() => handleSelectCity(c)}
                  sx={{
                    border: '1px solid',
                    borderColor: city === c ? 'error.main' : (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : '#e0e0e0',
                    borderRadius: '8px',
                    p: 1.5,
                    textAlign: 'center',
                    cursor: 'pointer',
                    bgcolor: city === c ? (theme) => theme.palette.mode === 'dark' ? 'rgba(244, 63, 94, 0.15)' : '#ffebee' : 'transparent',
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: 'error.main',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#fafafa'
                    }
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: city === c ? 'bold' : 'normal', color: city === c ? 'error.main' : 'inherit' }}>
                    {c}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        )}

      </DialogContent>
    </Dialog>
  );
}

export default CitySelectionModal;
