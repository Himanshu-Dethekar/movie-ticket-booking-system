import { useContext, useState } from "react";
import { Dialog, DialogTitle, DialogContent, Typography, TextField, Button, Grid, IconButton, Box, Container } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import CloseIcon from "@mui/icons-material/Close";
import { CityContext } from "../context/CityContext";

const POPULAR_CITIES = [
  "Nagpur",
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Bengaluru",
  "Delhi",
  "Chennai"
];

function CitySelectionModal() {
  const { isCityModalOpen, setIsCityModalOpen, changeCity, city } = useContext(CityContext);
  const [search, setSearch] = useState("");

  const handleClose = () => {
    // If a city exists, allow closing. Otherwise force them to pick.
    if (city) {
      setIsCityModalOpen(false);
    }
  };

  return (
    <Dialog open={isCityModalOpen} onClose={handleClose} maxWidth="sm" fullWidth>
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
      
      <DialogContent dividers>
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search for your city"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: "gray", mr: 1 }} />
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <Button 
            variant="text" 
            color="error" 
            startIcon={<MyLocationIcon />}
            onClick={() => changeCity("Nagpur")} // Placeholder for GPS
          >
            Detect my location
          </Button>
        </Box>

        <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2, textAlign: 'center' }}>
          Popular Cities
        </Typography>

        <Grid container spacing={2}>
          {POPULAR_CITIES.filter(c => c.toLowerCase().includes(search.toLowerCase())).map((c) => (
            <Grid item xs={4} sm={3} key={c}>
              <Box 
                onClick={() => changeCity(c)}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  p: 1.5,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'error.main',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }
                }}
              >
                <Typography variant="body2">{c}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button color="error">View All Cities</Button>
        </Box>

      </DialogContent>
    </Dialog>
  );
}

export default CitySelectionModal;
