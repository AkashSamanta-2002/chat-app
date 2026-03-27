import { createSlice } from "@reduxjs/toolkit";
import {
  getOtherUsersProfileThunk,
  getUserProfileThunk,
  loginUserThunk,
  logoutUserThunk,
  registerUserThunk,
} from "./user.thunk";
import toast from "react-hot-toast";

const initialState = {
  isAuthenticated: false,
  dataLoading: true,
  screenLoading: false,
  buttonLoading: false,
  error: null,
  userProfile: null,
  otherUsersProfile: [],
  selectedUser: JSON.parse(localStorage.getItem("selectedUser")),
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setSelectedUser: (state, action) => {
      localStorage.setItem("selectedUser", JSON.stringify(action.payload));
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (addBuilder) => {
    // Register
    addBuilder.addCase(registerUserThunk.pending, (state, action) => {
      state.buttonLoading = true;
      state.error = null;
    });

    addBuilder.addCase(registerUserThunk.fulfilled, (state, action) => {
      state.selectedUser = null;
      state.userProfile = action.payload?.newUser;
      state.isAuthenticated = true;
      state.buttonLoading = false;
      state.dataLoading = false;
      toast.success("Registered Successfully");
    });
    
    addBuilder.addCase(registerUserThunk.rejected, (state, action) => {
      toast.error(action.payload);
      state.error = action.payload;
      state.buttonLoading = false;
      state.dataLoading = false;
    });
    
    // Login
    addBuilder.addCase(loginUserThunk.pending, (state, action) => {
      state.buttonLoading = true;
      state.error = null;
    });
    
    addBuilder.addCase(loginUserThunk.fulfilled, (state, action) => {
      state.selectedUser = null;
      state.userProfile = action.payload?.user;
      state.isAuthenticated = true;
      state.buttonLoading = false;
      state.dataLoading = false;
      toast.success("Logged In");
    });

    addBuilder.addCase(loginUserThunk.rejected, (state, action) => {
      toast.error(action.payload);
      state.error = action.payload;
      state.buttonLoading = false;
      state.dataLoading = false;
    });

    // Logout
    addBuilder.addCase(logoutUserThunk.pending, (state, action) => {
      state.buttonLoading = true;
      state.error = null;
    });

    addBuilder.addCase(logoutUserThunk.fulfilled, (state, action) => {
      state.userProfile = null;
      state.isAuthenticated = false;
      state.buttonLoading = false;
      state.dataLoading = false;
      localStorage.clear();
      toast.success("Logged Out");
    });

    addBuilder.addCase(logoutUserThunk.rejected, (state, action) => {
      toast.error(action.payload);
      state.error = action.payload;
      state.buttonLoading = false;
      state.dataLoading = false;
    });

    // Get profile
    addBuilder.addCase(getUserProfileThunk.pending, (state, action) => {
      state.screenLoading = true;
      state.error = null;
    });

    addBuilder.addCase(getUserProfileThunk.fulfilled, (state, action) => {
      state.userProfile = action.payload?.user;
      state.isAuthenticated = true;
      state.screenLoading = false;
      state.dataLoading = false;
    });

    addBuilder.addCase(getUserProfileThunk.rejected, (state, action) => {
      state.error = action.payload;
      state.screenLoading = false;
      state.dataLoading = false;
    });

    // Get Other User Profile
    addBuilder.addCase(getOtherUsersProfileThunk.pending, (state, action) => {
      state.screenLoading = true;
      state.error = null;
    });

    addBuilder.addCase(getOtherUsersProfileThunk.fulfilled, (state, action) => {
      state.otherUsersProfile = action.payload?.users;
      state.screenLoading = false;
      state.dataLoading = false;
    });

    addBuilder.addCase(getOtherUsersProfileThunk.rejected, (state, action) => {
      state.error = action.payload;
      state.screenLoading = false;
      state.dataLoading = false;
    });
  },
});

export const { setSelectedUser } = userSlice.actions;
export default userSlice.reducer;
