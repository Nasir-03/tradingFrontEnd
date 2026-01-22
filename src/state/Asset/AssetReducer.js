import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAssetById = createAsyncThunk(
    "/asset/byId", async({assetId, jwt},thunkAPI) => {
        try{
           const res =  await axios.get(`${baseUrl}/asset/getAsset/${assetId}`,{
            headers: {Authorization: `Bearer ${jwt}`}
           })
           console.log('get asset By ID',res.data)
           return res.data
        }catch(err){
            return thunkAPI.rejectWithValue(err.message);
        }
    }
) 

export const getAssetByUserIdAndCoinId = createAsyncThunk(
    "/asset/byUserAndCoin", async({coinId, jwt},thunkAPI) => {
        try{
           const res = await axios.get(`${baseUrl}/asset/coin/${coinId}/user`,{
            headers: {Authorization: `Bearer ${jwt}`}
           })
           console.log('get asset by id and coinId',res.data)
           return res.data
        }catch(err){
            return thunkAPI.rejectWithValue(err.message);
        }
    }
) 

export const getAssetByUser = createAsyncThunk(
    "/asset/byUser", async({jwt},thunkAPI) => {
        try{
           const res = await axios.get(`${baseUrl}/asset/getUserAsset`,{
            headers: {Authorization: `Bearer ${jwt}`}
           })
           console.log('get user asset',res.data)
           return res.data
        }catch(err){
            console.log(err.response?.data)
            return thunkAPI.rejectWithValue(err.response?.data || err.message);
        }
    }
) 

const AssetSlice = createSlice({
    name: "asset",
    initialState: {
        loading: false,
        error: null,
        assetById: null,
        userIdAndCoinId: null,
        userAsset: []
    },
    reducers: {},
    extraReducers: (builders) => {
        builders
          .addCase(getAssetById.pending,(state) => {
             state.loading = true,
             state.error = null
          })

          .addCase(getAssetById.fulfilled,(state,action) => {
             state.loading = false,
             state.assetById = action.payload
          })

          .addCase(getAssetById.rejected,(state,action) => {
             state.loading = false,
             state.error = action.payload
          })

           .addCase(getAssetByUserIdAndCoinId.pending,(state) => {
             state.loading = true,
             state.error = null
          })

          .addCase(getAssetByUserIdAndCoinId.fulfilled,(state,action) => {
             state.loading = false,
             state.userIdAndCoinId = action.payload
          })

          .addCase(getAssetByUserIdAndCoinId.rejected,(state,action) => {
             state.loading = false,
             state.error = action.payload
          })

          .addCase(getAssetByUser.pending,(state) => {
             state.loading = true,
             state.error = null
          })

          .addCase(getAssetByUser.fulfilled,(state,action) => {
             state.loading = false,
             state.userAsset = action.payload
          })

          .addCase(getAssetByUser.rejected,(state,action) => {
             state.loading = false,
             state.error = action.payload
          })
    }
})

export default AssetSlice.reducer