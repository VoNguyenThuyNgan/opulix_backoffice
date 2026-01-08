import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import roomService from "./roomService";

// Thunks
export const getAllRooms = createAsyncThunk(
  "rooms/getAll",
  async (_, thunkAPI) => {
    try {
      return await roomService.getAllRooms();
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Lỗi khi tải danh sách phòng"
      );
    }
  }
);

export const createRoom = createAsyncThunk(
  "rooms/create",
  async (data, thunkAPI) => {
    try {
      return await roomService.createRoom(data);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Lỗi khi tạo phòng"
      );
    }
  }
);

export const updateRoom = createAsyncThunk(
  "rooms/update",
  async ({ id, updateData }, thunkAPI) => {
    try {
      return await roomService.updateRoom(id, updateData);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Lỗi khi cập nhật phòng"
      );
    }
  }
);

export const deleteRoom = createAsyncThunk(
  "rooms/delete",
  async (id, thunkAPI) => {
    try {
      return await roomService.deleteRoom(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Lỗi khi xoá phòng"
      );
    }
  }
);

// Slice
const roomSlice = createSlice({
  name: "room",
  initialState: {
    rooms: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get all
      .addCase(getAllRooms.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllRooms.fulfilled, (state, action) => {
        state.rooms = action.payload;
        state.isLoading = false;
      })
      .addCase(getAllRooms.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createRoom.fulfilled, (state, action) => {
        state.rooms.push(action.payload);
      })
      .addCase(createRoom.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Update
      .addCase(updateRoom.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.rooms.findIndex((r) => r._id === updated._id);
        if (index !== -1) {
          state.rooms[index] = updated;
        }
      })
      .addCase(updateRoom.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteRoom.fulfilled, (state, action) => {
        const deleted = action.payload;
        state.rooms = state.rooms.filter((r) => r._id !== deleted._id);
      })
      .addCase(deleteRoom.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default roomSlice.reducer;
