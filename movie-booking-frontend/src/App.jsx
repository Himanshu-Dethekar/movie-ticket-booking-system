import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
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

function App() {
  return (
    <AuthProvider>
      <CityProvider>
        <BrowserRouter>
          <Navbar />
          <CitySelectionModal />

          <Container disableGutters maxWidth={false} sx={{ py: 4 }}>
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
          </Routes>
        </Container>
      </BrowserRouter>
    </CityProvider>
  </AuthProvider>
);
}

export default App;