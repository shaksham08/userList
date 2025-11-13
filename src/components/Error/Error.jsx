import { Container, Box, Typography, Button } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Link } from "react-router-dom";

export const Error = ({ message }) => {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
        }}
      >
        <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main", mb: 2 }} />

        <Typography variant="h5" component="h2" gutterBottom>
          {message ?? "Something went wrong."}
        </Typography>
        <Button
          component={Link}
          to="/users"
          variant="contained"
          color="primary"
        >
          Go to Users
        </Button>
      </Box>
    </Container>
  );
};

export default Error;
