import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Admin } from "@/types/type";

interface AdminState {
  headers: string[];
  admins: Admin[];
  loading: boolean;
  error: string | null;
  loggedInAdmin: Admin | null;
  role: "admin" | "super-admin" | null;
  currentAdmin: Admin | null;
}

const initialState: AdminState = {
  headers: [
    "Resim",
    "Adı",
    "Soyadı",
    "Kullanıcı Adı",
    "E-posta",
    "Telefon Numarası",
    "Şehir",
    "Admin Rolü",
    "işlemler",
  ],
  admins: [],
  loading: false,
  error: null,
  loggedInAdmin: null,
  role: null,
  currentAdmin: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setCurrentAdmin(state, action: PayloadAction<Admin>) {
      state.currentAdmin = action.payload;
    },
    updateCurrentAdmin: (state, action: PayloadAction<Admin>) => {
      if (state.currentAdmin?.id === action.payload.id) {
        state.currentAdmin = action.payload;
      }
    },
    setAdmins: (state, action: PayloadAction<Admin[]>) => {
      state.admins = action.payload;
    },
    addAdmin: (state, action: PayloadAction<Admin>) => {
      state.admins = [...state.admins, action.payload];
    },
    updateAdmin: (state, action: PayloadAction<Admin>) => {
      const index = state.admins.findIndex(
        (admin) => admin.id === action.payload.id
      );
      if (index !== -1) {
        state.admins[index] = action.payload;
      }
    },
    deleteAdmin: (state, action: PayloadAction<number>) => {
      state.admins = state.admins.filter(
        (admin) => admin.id !== action.payload
      );
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setHeaders,
  setAdmins,
  addAdmin,
  updateAdmin,
  deleteAdmin,
  setLoading,
  setError,
  updateCurrentAdmin,
  setCurrentAdmin,
} = adminSlice.actions;
export default adminSlice.reducer;
