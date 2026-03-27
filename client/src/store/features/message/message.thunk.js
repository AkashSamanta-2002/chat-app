import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../components/utilities/axiosInstance";

export const getMessageThunk = createAsyncThunk(
  "message/getMessageThunk",
  async (id, {rejectWithValue}) => {
    try {
      const response = await axiosInstance.get(`/message/get-message/${id}`)
      return response?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data);
    }
  },
);

export const sendMessageThunk = createAsyncThunk(
  "message/sendMessageThunk",
  async ({receiverId, message}, {rejectWithValue}) => {
    try {
      const response = await axiosInstance.post(`/message/send-message/${receiverId}`, {
        message
      })
      return response?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data);
    }
  },
);
