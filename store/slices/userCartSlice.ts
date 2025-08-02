import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserCart } from "@/types/type";

interface CartState {
  headers: string[];
  carts: UserCart[];
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  headers: ["Adı", "Soyadı", "Ürün Sayısı", "Toplam Tutar", "Detay"],
  carts: [],
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setCarts: (state, action: PayloadAction<UserCart[]>) => {
      state.carts = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setHeaders, setCarts, setLoading, setError } = cartSlice.actions;

export default cartSlice.reducer;
