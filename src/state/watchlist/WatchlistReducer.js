import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getUserWatchlist = createAsyncThunk(
  "user/watchlist",
  async (jwt, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/api/watchList/user`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      console.log("user watchlist", res.data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// export const addItemToWatchlist = createAsyncThunk(
//   "add/item",
//   async ({ coinId, jwt }, thunkAPI) => {
//     try {
//       const res = await axios.patch(
//         `${baseUrl}/api/watchList/add/coin/${coinId}`,
//         {},
//         { headers: { Authorization: `Bearer ${jwt}` } }
//       );
//       console.log("added to watchlist ", res.data);
//       return res.data;
//     } catch (err) {
//      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
//     }
//   }
// );

export const addItemToWatchlist = createAsyncThunk(
  "add/item",
  async ({ coinId, jwt }, thunkAPI) => {
    try {
      const res = await axios.patch(
        `${baseUrl}/api/watchList/add/coin/${coinId}`,
        {},
        { headers: { Authorization: `Bearer ${jwt}` } }
      );

      return res.data;   // Bitcoin object
      console.log("added to watchlist ", res.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
      console.log("watchlist error", err);
    }
  }
);

const WatchlistSlice = createSlice({
  name: "watchlist",
  initialState: {
    loading: false,
    error: null,
    userWatchlist: [],
    addItem: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET WATCHLIST
      .addCase(getUserWatchlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserWatchlist.fulfilled, (state, action) => {
        state.loading = false;
        state.userWatchlist = action.payload.coins;
      })
      .addCase(getUserWatchlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD ITEM
      .addCase(addItemToWatchlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
  //     .addCase(addItemToWatchlist.fulfilled, (state, action) => {
  //       // state.loading = false;
  //       // state.addItem = action.payload;

  //       const coin = action.payload;

  //  const exists = state.userWatchlist.find(c => c.id === coin.id);

  //  if (exists) {
  //     // REMOVE FROM UI
  //     state.userWatchlist = state.userWatchlist.filter(c => c.id !== coin.id);
  //  } else {
  //     // ADD TO UI
  //     state.userWatchlist.push(coin);
  //  }

  //  state.loading = false;
  //     })

  .addCase(addItemToWatchlist.fulfilled, (state, action) => {

  const coin = action.payload;

  // 🛡️ 1. Safety check
  if (!coin || !coin.id) {
    state.loading = false;
    return;
  }

  // 🛡️ 2. Ensure array exists
  if (!Array.isArray(state.userWatchlist)) {
    state.userWatchlist = [];
  }

  // ✅ 3. Toggle logic based on backend behavior
  const exists = state.userWatchlist.some(
    (c) => String(c.id) === String(coin.id)
  );

  if (exists) {
    // REMOVE
    state.userWatchlist = state.userWatchlist.filter(
      (c) => String(c.id) !== String(coin.id)
    );
  } else {
    // ADD
    state.userWatchlist.push(coin);
  }

  state.loading = false;
})


      .addCase(addItemToWatchlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default WatchlistSlice.reducer;
