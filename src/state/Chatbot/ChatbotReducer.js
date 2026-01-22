import { baseUrl } from "@/Backend/BackendUrl";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
// import thunk from "thunk";


export const askChatbotQuestion = createAsyncThunk(
    "chatbot/askQuestion",async ({prompt, jwt} ,thunkAPI) => {
       try{
        const response = await axios.post(`${baseUrl}/chatbot/ask`,{
            prompt: prompt
        },{headers: {
            Authorization: `Bearer ${jwt}`
        }})
        console.log("chatbot response", response.data);
        return response.data;
       }catch(err){
        return thunkAPI.rejectWithValue(
            err.response?.data?.message || err.message
        );
       }
    }
);

const chatbotSlice = createSlice({
    name: "chatbot",
    initialState: {
        loading: false,
        error: null,
        messages: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(askChatbotQuestion.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(askChatbotQuestion.fulfilled, (state, action) => {
            state.loading = false;  
            state.messages.push(action.payload);
        })
        .addCase(askChatbotQuestion.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        }); 
    }
});

export default chatbotSlice.reducer;