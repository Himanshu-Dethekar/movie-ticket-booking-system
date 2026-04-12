import { useMemo, useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container, ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Shows from "./pages/Shows";
import Seats from "./pages/Seats";
import MyBookings from "./pages/MyBookings";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { CityProvider } from "./context/CityContext";
import CitySelectionModal from "./components/CitySelectionModal";
import BookingSuccess from "./pages/BookingSuccess";
import { ThemeProviderWrapper, ThemeContext } from "./context/ThemeContext";
import { SearchProvider } from "./context/SearchContext";

function MainApp() {
  const { mode } = useContext(ThemeContext);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'dark'
            ? {
                // Dark mode palette (Cinematic)
                primary: { main: '#f43f5e' },
                background: { default: '#0b0f19', paper: '#1e293b' },
              }
            : {
                // Light mode palette (Soft, modern)
                primary: { main: '#f43f5e' },
                background: { default: '#f1f5f9', paper: '#ffffff' },
                text: { primary: '#1e293b', secondary: '#64748b' }
              }),
        },
        typography: {
          fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
          button: {
            textTransform: 'none',
            fontWeight: 'bold',
          }
        },
        shape: {
          borderRadius: 8,
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <SearchProvider>
          <CityProvider>
            <BrowserRouter>
              <Navbar />
              <CitySelectionModal />

              <Container disableGutters maxWidth={false} sx={{ py: { xs: 2, md: 4 } }}>
                <Routes>
                  <Route path="/" element={<Movies />} />
                  <Route path="/movie/:movieId" element={<MovieDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/shows/:movieId" element={<Shows />} />
                  <Route path="/seats/:showId" element={
                    <ProtectedRoute>
                      <Seats />
                    </ProtectedRoute>
                  } />
                  <Route path="/my-bookings" element={
                    <ProtectedRoute>
                      <MyBookings />
                    </ProtectedRoute>
                  } />
                  <Route path="/booking-success" element={
                    <ProtectedRoute>
                      <BookingSuccess />
                    </ProtectedRoute>
                  } />
                </Routes>
              </Container>
            </BrowserRouter>
          </CityProvider>
        </SearchProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <ThemeProviderWrapper>
      <MainApp />
    </ThemeProviderWrapper>
  );
}

export default App;