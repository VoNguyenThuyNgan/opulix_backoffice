import api from "../../services/api";

const login = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

const register = async (userData) => {
  const response = await api.post("auth/register", userData);
  return response.data;
};

// eslint-disable-next-line import/no-anonymous-default-export
export default { login, register };
