import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SaleProducts } from "@/types/type";

interface SaleProductState {
  headers: string[];
  saleProducts: SaleProducts[];
  loading: boolean;
  error: string | null;
}

const initialState: SaleProductState = {
  headers: [],
  saleProducts: [],
  loading: false,
  error: null,
};

const saleProductSlice = createSlice({
  name: "saleProduct",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<"super-admin" | "admin">) => {
      if (action.payload === "admin") {
        state.headers = [
          "Ürün Resmi",
          "Ürün Adı",
          "Market Adı",
          "Normal Fiyat",
          "İndirimli Fiyat",
          "İndirim Oranı",
          "Stok Miktarı",
          "Başlangıç Tarihi",
          "Bitiş Tarihi",
          "İşlemler",
        ];
      } else {
        state.headers = [
          "Ürün Resmi",
          "Ürün Adı",
          "Market Adı",
          "Normal Fiyat",
          "İndirimli Fiyat",
          "İndirim Oranı",
          "Stok Miktarı",
          "Başlangıç Tarihi",
          "Bitiş Tarihi",
        ];
      }
    },
    setSaleProducts: (state, action: PayloadAction<SaleProducts[]>) => {
      state.saleProducts = action.payload;
    },
    addSaleProduct: (state, action: PayloadAction<SaleProducts>) => {
      state.saleProducts = [action.payload, ...state.saleProducts];
    },
    updateSaleProduct: (state, action: PayloadAction<SaleProducts>) => {
      const index = state.saleProducts.findIndex(
        (saleProduct) => saleProduct.id === action.payload.id
      );
      if (index !== -1) {
        state.saleProducts[index] = action.payload;
      }
    },
    deleteSaleProduct: (state, action: PayloadAction<number>) => {
      state.saleProducts = state.saleProducts.filter(
        (saleProduct) => saleProduct.id !== action.payload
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
  setSaleProducts,
  addSaleProduct,
  updateSaleProduct,
  deleteSaleProduct,
  setLoading,
  setError,
} = saleProductSlice.actions;
export default saleProductSlice.reducer;
