/* eslint-disable import/no-anonymous-default-export */
import api from "../../services/api";

const getAllHotels = async () => {
  const response = await api.get("/hotels");
  return response.data;
};

const createHotel = async (data) => {
  const response = await api.post("hotels", data);
  return response.data;
};

const updateHotel = async (id, updateData) => {
  const response = await api.put(`/hotels/${id}`, updateData);
  return response.data;
};

const deleteHotel = async (id) => {
  const response = await api.delete(`hotels/${id}`);
  return response.data;
};

export default { getAllHotels, updateHotel, deleteHotel, createHotel };
