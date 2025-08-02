import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Admin = {
  id: number;
  name: string;
  surname: string;
  username: string;
  email: string;
  phoneNumber: string;
  profilePic: string;
  city: string;
  adminRole: "admin" | "super-admin" | null;
};

export interface AuthState {
  admin: Admin | null;
  token: string | null;
  isAuthenticated: boolean;
  error: string | null;
  loading: boolean;
}

const initialState: AuthState = {
  admin: null,
  token: null,
  isAuthenticated: false,
  error: null,
  loading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Giriş yaparken admin ve tken bilgilerini ayarlar
    setLoggedInAdmin: (
      state,
      action: PayloadAction<{ admin: Admin; token: string }>
    ) => {
      state.admin = action.payload.admin;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
    },
    //Çıkış Yapıldığında Admin Bilgilerini Temizler
    clearAdmin: (state) => {
      state.admin = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    logout: (state) => {
      state.admin = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setLoggedInAdmin, clearAdmin, setError, setLoading, logout } =
  authSlice.actions;

export default authSlice.reducer;
