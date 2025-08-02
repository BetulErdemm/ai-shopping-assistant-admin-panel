import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductMarket } from "@/types/type";

interface ProductMarketState {
  headers: string[];
  marketProducts: ProductMarket[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductMarketState = {
  headers: [],
  marketProducts: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<"super-admin" | "admin">) => {
      if (action.payload === "admin") {
        state.headers = [
          "Ürün Resmi",
          "Ürün Adı",
          "Ürün Gramı",
          "Market Adı",
          "Normal Fiyatı",
          "İndirimli Fiyat",
          "İndirim Oranı",
          "Stok Miktarı",
          "İndirim Başlangıç Tarihi",
          "İndirim Bitiş Tarihi",
          "İşlemler",
        ];
      } else {
        state.headers = [
          "Ürün Resmi",
          "Ürün Adı",
          "Ürün Gramı",
          "Market Adı",
          "Normal Fiyatı",
          "İndirimli Fiyat",
          "İndirim Oranı",
          "Stok Miktarı",
          "İndirim Başlangıç Tarihi",
          "İndirim Bitiş Tarihi",
        ];
      }
    },
    setProductsMarket: (state, action: PayloadAction<ProductMarket[]>) => {
      state.marketProducts = action.payload;
    },
    addProductMarket: (state, action: PayloadAction<ProductMarket>) => {
      state.marketProducts = [...state.marketProducts, action.payload];
    },
    updateProductMarket: (state, action: PayloadAction<ProductMarket>) => {
      const index = state.marketProducts.findIndex(
        (product) => product.id === action.payload.id
      );
      if (index !== -1) {
        state.marketProducts[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.marketProducts = state.marketProducts.filter(
        (product) => product.id !== action.payload
      );
    },
    setMarketProductsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setMarketProductsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setHeaders,
  setProductsMarket,
  addProductMarket,
  updateProductMarket,
  deleteProduct,
  setMarketProductsLoading,
  setMarketProductsError,
} = productSlice.actions;
export default productSlice.reducer;
