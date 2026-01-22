import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const withdrawlRequest = createAsyncThunk(
  "withdraw/request",
  async ({ amount, jwt }, thunkAPI) => {
    try {
      const res = await axios.post(
        `${baseUrl}/withdrawl/request/${amount}`,
        null,
        { headers: { Authorization: `Bearer ${jwt}` } }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const proceedWithdrawl = createAsyncThunk(
  "withdraw/proceed",
  async ({ id, accept, jwt }, thunkAPI) => {
    try {
      const res = await axios.patch(
        `${baseUrl}/withdrawl/api/admin/withdrawl/${id}/proceed/${accept}`,
        null,
        { headers: { Authorization: `Bearer ${jwt}` } }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const getWithdrawlHistory = createAsyncThunk(
  "withdraw/history",
  async ({jwt}, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/withdrawl/api/withdrawl`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      console.log("hisstory...",res.data)
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);


export const getWithdrawlRequest = createAsyncThunk(
  "withdraw/adminRequests",
  async ({jwt}, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/withdrawl/api/admin/withdrawl`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const addPaymentDetails = createAsyncThunk(
  "payment/addDetails",
  async ({ paymentDetails, jwt }, thunkAPI) => {
    try {
      const res = await axios.post(
        `${baseUrl}/api/payment-details`,
        paymentDetails,
        { headers: { Authorization: `Bearer ${jwt}` } }
      );
      console.log("add payment details",res.data)
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const getPaymentDetails = createAsyncThunk(
  "payment/getDetails",
  async ({ jwt }, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/api/payment-details`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      console.log("payment details ",res.data)
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);



const WithdrawlSlice = createSlice({
  name: "withdraw",
  initialState: {
    loading: false,
    error: null,
    history: [],
    adminRequests: [],
    paymentDetails: null,
    lastRequest: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Withdraw Request
      .addCase(withdrawlRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(withdrawlRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.lastRequest = action.payload;
      })
      .addCase(withdrawlRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // User History
      .addCase(getWithdrawlHistory.fulfilled, (state, action) => {
        state.history = action.payload;
      })

      // Admin Requests
      .addCase(getWithdrawlRequest.fulfilled, (state, action) => {
        state.adminRequests = action.payload;
      })

      // Proceed
      .addCase(proceedWithdrawl.fulfilled, (state, action) => {
        state.adminRequests = state.adminRequests.filter(
          (w) => w.id !== action.payload.id
        );
      })

      // Payment Details
      .addCase(addPaymentDetails.fulfilled, (state, action) => {
        state.paymentDetails = action.payload;
      })
      .addCase(getPaymentDetails.fulfilled, (state, action) => {
        state.paymentDetails = action.payload;
      });
  }
});

export default WithdrawlSlice.reducer;
