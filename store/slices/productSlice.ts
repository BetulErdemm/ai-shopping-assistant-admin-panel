import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/type";

interface ProductState {
  headers: string[];
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  headers: [],
  products: [],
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
          "İçerisindekiler",
          "Kategori Adı",
          "Marka Adı",
          "Ürün Gramı",
          "İşlemler",
        ];
      } else {
        state.headers = [
          "Ürün Resmi",
          "Ürün Adı",
          "İçerisindekiler",
          "Kategori Adı",
          "Marka Adı",
          "Ürün Gramı",
          "İşlemler",
        ];
      }
    },
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products = [...state.products, action.payload];
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(
        (product) => product.id === action.payload.id
      );
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    },
    setProductLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProductError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setHeaders,
  setProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  setProductLoading,
  setProductError,
} = productSlice.actions;
export default productSlice.reducer;
