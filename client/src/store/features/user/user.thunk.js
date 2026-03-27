import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../components/utilities/axiosInstance";

export const registerUserThunk = createAsyncThunk(
  "user/signupUserThunk",
  async ({fullName, email, gender, password}, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post("/user/signup", {
          fullName,
          email,
          gender,
          password
        });
        return response?.data;
    } catch (error) {
      console.error(error?.response);
      const errorMessage = error?.response?.data?.message;
      return rejectWithValue(errorMessage);
    }
  },
);

export const loginUserThunk = createAsyncThunk(
  "user/loginUserthunk",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/user/login", {
        email,
        password,
      });
      return response?.data;
    } catch (error) {
      console.error(error?.response);
      const errorMessage = error?.response?.data?.message;
      return rejectWithValue(errorMessage);
    }
  },
);

export const logoutUserThunk = createAsyncThunk(
  "user/logoutUserThunk",
  async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post("/user/logout");
        return response?.data;
    } catch (error) {
      console.error(error?.response);
      const errorMessage = error?.response?.data?.message;
      return rejectWithValue(errorMessage);
    }
  },
);

export const getUserProfileThunk = createAsyncThunk(
  "user/getUserProfileThunk",
  async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get("/user/get-profile");
        return response?.data;
    } catch (error) {
      const errorMessage = error?.response?.data?.message;
      return rejectWithValue(errorMessage);
    }
  },
);

export const getOtherUsersProfileThunk = createAsyncThunk(
  "user/getOtherUserProfileThunk",
  async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get("/user/get-other-users");
        return response?.data;
    } catch (error) {
      const errorMessage = error?.response?.data?.message;
      return rejectWithValue(errorMessage);
    }
  },
);
