import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner";

// export const payOrder = createAsyncThunk(
//   "order/create",
//   async ({ req, jwt }, thunkAPI) => {
//     try {
//       const res = await axios.post(`${baseUrl}/order/payOrder`, req, {
//         headers: { Authorization: `Bearer ${jwt}` }
//       });
//       console.log("pay order data is --- ",res.data)
//       return res.data;
//     } catch (err) {
//       return thunkAPI.rejectWithValue(err.message);
//     }
//   }
// );

export const payOrder = createAsyncThunk(
  "order/create",
  async ({ req, jwt }, thunkAPI) => {
    try {
      const res = await axios.post(
        `${baseUrl}/order/payOrder`,
        req,
        { headers: { Authorization: `Bearer ${jwt}` } }
      );

      return {
        data: res.data,
        orderType: req.orderType,
        quantity: req.quantity,
        coinId: req.coinId
      };

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || "Order failed"
      );
    }
  }
);

export const getOrderById = createAsyncThunk(
  "order/getById",
  async ({ orderId, jwt }, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/order/getOrderById/${orderId}`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);


export const getAllOrderFromUser = createAsyncThunk(
  "order/getAll",
  async ({ orderType, assetSymbol, jwt }, thunkAPI) => {
    try {
      const res = await axios.get(`${baseUrl}/order/getAllOrder`, {
        headers: { Authorization: `Bearer ${jwt}` },
        params: {
          order_type: orderType,
          asset_symbol: assetSymbol
        }
      });
      console.log("All user orders ",res.data)
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);


const orderSlice = createSlice({
    name: "order",
    initialState: {
        loading: false,
        error: null,
        payOrder: null,
        orderById: null,
        userOrder: []
    },
    reducers: {},
    extraReducers: (builders) => {
        builders
          .addCase(payOrder.pending, (state) => {
            state.loading = true,
            state.error = null
          })

          // .addCase(payOrder.fulfilled, (state, action) => {
          //   state.payOrder = action.payload,
          //   state.loading = false 
          // })

          .addCase(payOrder.fulfilled, (state, action) => {
  state.loading = false;
  state.payOrder = action.payload.data;

  const { orderType, quantity, coinId } = action.payload;

  if (orderType === "BUY") {
    toast.success(
      `Successfully bought ${quantity} ${coinId.toUpperCase()}`
    );
  } else {
    toast.success(
      `Successfully sold ${quantity} ${coinId.toUpperCase()}`
    );
  }
})


          .addCase(payOrder.rejected, (state, action) => {
            state.error = action.payload,
            state.loading = false 

            toast.error(action.payload || "Order failed");
          })

          .addCase(getOrderById.pending, (state) => {
            state.loading = true,
            state.error = null
          })

          .addCase(getOrderById.fulfilled, (state, action) => {
            state.orderById = action.payload,
            state.loading = false 
          })

          .addCase(getOrderById.rejected, (state, action) => {
            state.error = action.payload,
            state.loading = false 
          })

          .addCase(getAllOrderFromUser.pending, (state) => {
            state.loading = true,
            state.error = null
          })

          .addCase(getAllOrderFromUser.fulfilled, (state, action) => {
            state.userOrder = action.payload,
            state.loading = false 
          })

          .addCase(getAllOrderFromUser.rejected, (state, action) => {
            state.error = action.payload,
            state.loading = false 
          })
    }
})

export default orderSlice.reducer