import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/types/type";

interface UserState {
  headers: string[];
  users: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  headers: [
    "Resim",
    "Adı",
    "Soyadı",
    "Kullanıcı Adı",
    "E-posta",
    "Telefon Numarası",
    "Şehir",
  ],
  users: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setHeaders, setUsers, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
