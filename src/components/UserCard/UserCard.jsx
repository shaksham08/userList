import {
  Card,
  CardContent,
  Typography,
  Button,
  CardActions,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  const { id, name, username, email, address = {}, company = {} } = user;

  const { city } = address;
  const { name: companyName } = company;

  return (
    <Card
      sx={{
        padding: 2,
        borderRadius: 3,
        boxShadow: 2,
        transition: "0.3s",
        "&:hover": { boxShadow: 4 },
      }}
    >
      <CardContent>
        <Typography variant="h6" component="div">
          {name}
        </Typography>

        <Typography sx={{ color: "text.secondary", mb: 1 }}>
          <Box component="span" fontWeight="600">
            UserName:
          </Box>{" "}
          @{username}
        </Typography>

        <Typography variant="body2">
          <Box component="span" fontWeight="600">
            Email:
          </Box>{" "}
          {email}
        </Typography>
        <Typography variant="body2">
          <Box component="span" fontWeight="600">
            City:
          </Box>{" "}
          {city}
        </Typography>
        <Typography variant="body2">
          <Box component="span" fontWeight="600">
            Company Name:
          </Box>{" "}
          {companyName}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          variant="contained"
          size="small"
          component={Link}
          to={`/users/${id}`}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
