import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Movies from "./pages/Movies";
import Shows from "./pages/Shows";
import Seats from "./pages/Seats";
import MyBookings from "./pages/MyBookings";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shows/:movieId" element={<Shows />} />
          <Route path="/seats/:showId" element={<Seats />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;