import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import transactionReducer from "../features/Dashboard/components/TransactionList/transactionSlice";
import hotelReducer from "../features/Hotels/hotelSlice";
import roomReducer from "../features/Rooms/roomSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    hotel: hotelReducer,
    room: roomReducer,
    transaction: transactionReducer,
  },
});
