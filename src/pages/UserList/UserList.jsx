import { Typography } from "@mui/material";
import { fetchUsersList } from "../../api/userApi";
import Error from "../../components/Error/Error";
import Loader from "../../components/Loader/Loader";
import UserCard from "../../components/UserCard/UserCard";
import { useFetch } from "../../hooks/useFetch";

const UserList = () => {
  const {
    data: userListData = [],
    loading,
    error,
  } = useFetch(fetchUsersList, []);

  if (loading) return <Loader />;

  if (error) return <Error message={error} />;

  if (!userListData || userListData.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <Typography variant="h5">No users available</Typography>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{ marginBottom: 3, fontWeight: 600, textAlign: "center" }}
      >
        User Directory
      </Typography>
      <div
        style={{
          display: "grid",
          gap: "20px",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          padding: "20px",
        }}
      >
        {userListData.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserList;
