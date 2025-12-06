import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  auth: Cookies.get("token") ? true : false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      Cookies.set("token", action.payload, { expires: 1 });
      state.auth = true;
    },
    logout: (state) => {
      Cookies.remove("token");
      state.auth = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
