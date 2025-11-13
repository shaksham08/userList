import { useFetch } from "../../hooks/useFetch";
import { fetchUserById } from "../../api/userApi";
import { Navigate, useParams, Link } from "react-router-dom";
import { useCallback } from "react";
import Error from "../../components/Error/Error";
import Loader from "../../components/Loader/Loader";
import {
  Card,
  CardContent,
  Divider,
  Typography,
  Button,
  Box,
} from "@mui/material";

const UserDetail = () => {
  const { id } = useParams();

  if (!id) return <Navigate to="/users" replace />;

  const fetchFn = useCallback(() => fetchUserById(id), [id]);

  const { data: user, loading, error } = useFetch(fetchFn, null);

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;
  if (!user) return <h1>No user found</h1>;

  const {
    name,
    username,
    email,
    phone,
    website,
    address = {},
    company = {},
  } = user;

  const { street, suite, city, zipcode, geo = {} } = address;

  const { lat, lng } = geo;

  const { name: companyName, catchPhrase, bs } = company;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 600, mb: 3, textAlign: "center" }}
      >
        User Details
      </Typography>

      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent sx={{ padding: "30px" }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {name}
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 2 }}>
            <Box component="span" fontWeight="600">
              UserName:
            </Box>{" "}
            {username}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
            Contact Information
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Email:
            </Box>{" "}
            {email}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Phone:
            </Box>{" "}
            {phone}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Website:
            </Box>{" "}
            {website}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
            Address
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Street:
            </Box>{" "}
            {street}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Suite:
            </Box>{" "}
            {suite}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              City:
            </Box>{" "}
            {city}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Zipcode:
            </Box>
            {zipcode}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Geo:
            </Box>{" "}
            {lat}, {lng}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
            Company
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Name:
            </Box>{" "}
            {companyName}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Catch Phrase:
            </Box>{" "}
            {catchPhrase}
          </Typography>

          <Typography variant="body1">
            <Box component="span" fontWeight="600">
              Business:
            </Box>{" "}
            {bs}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Button
            variant="contained"
            component={Link}
            to="/users"
            sx={{ textTransform: "none" }}
          >
            Back to Users
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDetail;
