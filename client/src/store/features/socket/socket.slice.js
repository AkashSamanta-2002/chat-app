import { createSlice } from "@reduxjs/toolkit";
import { io } from "socket.io-client";

const initialState = {
  socket: null,
  onlineUsers: null,
};

const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    initialiseSocket: (state, action) => {
      if (!action.payload) return;
      const socket = io(import.meta.env.VITE_CLIENT_URL, {
        query: {
          userId: action.payload,
        },
      });
      state.socket = socket;
    },
    setOnlineUsers: (state, action) => {
      state.onlineUsers = action.payload;
    },
  },
});

export const { initialiseSocket, setOnlineUsers } = socketSlice.actions;
export default socketSlice.reducer;
