import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import hotelService from "./hotelService";

export const getAllHotels = createAsyncThunk(
  "hotels/getAll",
  async (_, thunkAPI) => {
    try {
      return await hotelService.getAllHotels();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createHotel = createAsyncThunk("hotels/create", async (data) => {
  const result = await hotelService.createHotel(data);
  return result;
});

export const updateHotel = createAsyncThunk(
  "hotels/update",
  async ({ id, data }, thunkAPI) => {
    try {
      return await hotelService.updateHotel(id, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteHotel = createAsyncThunk(
  "hotels/delete",
  async (id, thunkAPI) => {
    try {
      return await hotelService.deleteHotel(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const hotelSlice = createSlice({
  name: "hotel",
  initialState: {
    hotels: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllHotels.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllHotels.fulfilled, (state, action) => {
        state.isLoading = false;
        state.hotels = action.payload;
      })
      .addCase(getAllHotels.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(updateHotel.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateHotel.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.hotels.findIndex(
          (h) => h._id === action.payload._id
        );
        if (index !== -1) {
          state.hotels[index] = action.payload;
        }
      })
      .addCase(updateHotel.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(deleteHotel.fulfilled, (state, action) => {
        const deletedId = action.meta.arg; //id truyền vào khi gọi deleteHotel(id)
        state.hotels = state.hotels.filter((h) => h._id !== deletedId);
      })
      .addCase(createHotel.fulfilled, (state, action) => {
        state.hotels.push(action.payload);
      });
  },
});

export default hotelSlice.reducer;
