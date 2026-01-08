/* eslint-disable import/no-anonymous-default-export */
import api from "../../services/api";

const getAllRooms = async () => {
  const response = await api.get("/rooms");
  return response.data;
};

const createRoom = async (data) => {
  const response = await api.post("/rooms", data);
  return response.data;
};

const updateRoom = async (id, updateData) => {
  const response = await api.put(`/rooms/${id}`, updateData);
  return response.data;
};

const deleteRoom = async (id) => {
  const response = await api.delete(`rooms/${id}`);
  return response.data;
};

export default { getAllRooms, updateRoom, deleteRoom, createRoom };
