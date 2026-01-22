import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner";

export const getUserWallet = createAsyncThunk(
  "wallet/fetchUserWallet",
  async (jwt, thunkAPI) => {
    try {
      const response = await axios.get(`${baseUrl}/wallet/getUserWallet`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("user wallet, ", response.data);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

export const depositMoney = createAsyncThunk(
  "wallet/deposit",
  async ({ jwt, orderId, paymentId }, thunkAPI) => {
    try {
      const res = await axios.put(
        `${baseUrl}/wallet/api/wallet/deposit?order_id=${orderId}&payment_id=${paymentId}`,
        {},
        {
          headers: { Authorization: `Bearer ${jwt}` },
        }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

export const paymentHandler = createAsyncThunk(
  "payment/create",
  async ({ jwt, paymentMethod, amount }, thunkAPI) => {
    try {
      const res = await axios.post(
        `${baseUrl}/api/payment/${paymentMethod}/amount/${amount}`,
        {},
        // { headers: { Authorization: `Bearer ${jwt}` } }
        {
          headers: {
            Authorization: `Bearer ${jwt.trim()}`,
          },
        }
      );
      console.log("payment started... ", res.data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

export const transferMoney = createAsyncThunk(
  "wallet/transfer",
  async ({ jwt, walletId, amount }, thunkAPI) => {
    try {
      const res = await axios.put(
        `${baseUrl}/wallet/${walletId}/transfer`,
        { amount },
        { headers: { Authorization: `Bearer ${jwt}` } }
      );
      toast.success("Transfer Successful");
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

const walletSlice = createSlice({
  name: "wallet",

  initialState: {
    userWallet: {},
    loading: false,
    error: null,
    transactions: [],
    payment: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // userWallet
      .addCase(getUserWallet.pending, (state) => {
        (state.loading = true), (state.error = null);
      })

      .addCase(getUserWallet.fulfilled, (state, action) => {
        (state.userWallet = action.payload), (state.loading = false);
      })

      .addCase(getUserWallet.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })

      // paymentHandler
      .addCase(paymentHandler.pending, (state) => {
        (state.loading = true), (state.error = null);
      })

      .addCase(paymentHandler.fulfilled, (state, action) => {
        (state.payment = action.payload), (state.loading = false);
      })

      .addCase(paymentHandler.rejected, (state, action) => {
        (state.error = action.payload), (state.loading = false);
      })

      // transfermoney
      .addCase(transferMoney.pending, (state) => {
        (state.error = null), (state.loading = true);
      })

      .addCase(transferMoney.fulfilled, (state, action) => {
        (state.loading = false), (state.transactions = action.payload);
        console.log("form submitted. ",action.payload);
      })

      .addCase(transferMoney.rejected, (state, action) => {
        (state.error = action.payload), (state.loading = false);
      })

      .addCase(depositMoney.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(depositMoney.fulfilled, (state, action) => {
        state.loading = false;
        state.userWallet = action.payload;
      })

      .addCase(depositMoney.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default walletSlice.reducer;