import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./authService";

let user = null;
let token = null;

//initalState of auth (based on localStorage if present)
//If the user has logged in before, the user information will be reloaded to maintain the state
try {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  user =
    storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
  token = storedToken && storedToken !== "undefined" ? storedToken : null;
} catch (error) {
  console.error("Lỗi khi đọc từ localStorage:", error);
  user = null;
  token = null;
}

//Create async action to call Login API
export const login = createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      const data = await authService.login(userData);
      localStorage.setItem("token", data.token);
      return {
        user: data.user,
        token: data.token,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (userData, thunkAPI) => {
    try {
      //If call API successful
      return await authService.register(userData);
    } catch (error) {
      //If call API unsucessful
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

//Create authSlice
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: user || null,
    token: token || null,
    isLoading: false,
    error: null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.clear();
    },
  },

  //process login results
  extraReducers: (builder) => {
    builder
      //pending : sending request -> showing loading
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      //fulfilled: login successfully -> save user, token to Redux + _localStorage
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user; //save the user information to Redux store
        state.token = action.payload.token; //save token to Redux store
        state.isLoading = false;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })

      //rejected:  error while loggin in -> show message in UI
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
