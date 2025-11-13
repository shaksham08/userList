import { axiosClient } from "./axiosClient";

export const fetchUsersList = async () => {
  const response = await axiosClient.get("/users");
  return response.data;
};

export const fetchUserById = async (id) => {
  const response = await axiosClient.get(`/users/${id}`);
  return response.data;
};
