import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";


// 🔹 FETCH GIGS
export const fetchGigs = createAsyncThunk(
  "gigs/fetch",
  async (search = "") => {
    const res = await api.get(`/gigs?search=${search}`);
    return res.data;
  }
);

// 🔹 CREATE GIG
export const createGig = createAsyncThunk(
  "gigs/create",
  async (data) => {
    const res = await api.post("/gigs", data);
    return res.data;
  }
);

const gigSlice = createSlice({
  name: "gigs",
  initialState: { gigs: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchGigs.fulfilled, (state, action) => {
      state.gigs = action.payload;
    });
  },
});

export default gigSlice.reducer;
