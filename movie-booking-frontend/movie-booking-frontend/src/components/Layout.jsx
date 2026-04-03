import { Container } from "@mui/material";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <>
      <Navbar />

      <Container style={{ marginTop: "40px" }}>
        {children}
      </Container>
    </>
  );
}

export default Layout;