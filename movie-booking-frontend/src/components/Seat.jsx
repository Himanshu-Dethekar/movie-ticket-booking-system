import { Button } from "@mui/material";

function Seat({ seat, selected, toggleSeat }) {
  // Backend provides `is_booked`; treat anything truthy as booked.
  const isBooked = Boolean(seat?.is_booked);
  const isAvailable = !isBooked;
  const isSelected = selected.includes(seat.id);

  return (
    <Button
      onClick={() => toggleSeat(seat.id)}
      disabled={!isAvailable && !isSelected}
      variant={isSelected ? "contained" : "outlined"}
      color={isSelected ? "success" : isAvailable ? "primary" : "error"}
      sx={{
        minWidth: "45px",
        minHeight: "45px",
        padding: "8px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: "bold",
        opacity: !isAvailable && !isSelected ? 0.5 : 1,
        cursor: !isAvailable && !isSelected ? "not-allowed" : "pointer",
      }}
    >
      {seat.row}{seat.number}
    </Button>
  );
}

export default Seat;