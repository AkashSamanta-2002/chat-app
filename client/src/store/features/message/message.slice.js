import { createSlice } from "@reduxjs/toolkit";
import { getMessageThunk, sendMessageThunk } from "./message.thunk";
import toast from "react-hot-toast";

const initialState = {
  messages: null,
  screenLoading: true,
  error: null,
};

const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setMessages: (state, action) => {
      const oldMessages = state.messages ?? [];
      state.messages = [...oldMessages, action.payload];
    },
  },
  extraReducers: (addBuilder) => {
    // get message
    addBuilder.addCase(getMessageThunk.pending, (state, action) => {
      state.screenLoading = true;
      state.error = null;
    });

    addBuilder.addCase(getMessageThunk.fulfilled, (state, action) => {
      state.messages = action.payload?.responseData?.messages;
      state.screenLoading = false;
    });

    addBuilder.addCase(getMessageThunk.rejected, (state, action) => {
      state.screenLoading = false;
      state.error = action.payload?.message;
      toast.error(action.payload?.message);
    });

    // send message
    addBuilder.addCase(sendMessageThunk.pending, (state, action) => {
      state.error = null;
    });

    addBuilder.addCase(sendMessageThunk.fulfilled, (state, action) => {
      const oldMessages = state.messages ?? [];
      state.messages = [...oldMessages, action.payload?.responseData];

      state.screenLoading = false;
    });

    addBuilder.addCase(sendMessageThunk.rejected, (state, action) => {
      state.screenLoading = false;
      state.error = action.payload?.message;
      toast.error(action.payload?.message);
    });
  },
});

export const { setMessages } = messageSlice.actions;
export default messageSlice.reducer;
