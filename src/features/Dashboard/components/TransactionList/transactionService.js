/* eslint-disable import/no-anonymous-default-export */
import api from "../../../../services/api";

const createTransaction = async (data) => {
  const response = await api.post("/transactions", data);
  return response.data;
};

const getTransactionsByUser = async (userId) => {
  const response = await api.get(`/transactions/user/${userId}`);
  return response.data;
};

const getAllTransactions = async () => {
  const response = await api.get("/transactions");
  return response.data;
};

export default { createTransaction, getTransactionsByUser, getAllTransactions };
