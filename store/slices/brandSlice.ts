import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Brand } from "@/types/type";

interface BrandState {
  headers: string[];
  brands: Brand[];
  loading: boolean;
  error: string | null;
}

const initialState: BrandState = {
  headers: ["Marka Logosu", "Marka Adı", "İşlemler"],
  brands: [],
  loading: false,
  error: null,
};

const brandlice = createSlice({
  name: "brand",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setBrands: (state, action: PayloadAction<Brand[]>) => {
      state.brands = action.payload;
    },
    addBrand: (state, action: PayloadAction<Brand>) => {
      state.brands = [...state.brands, action.payload];
    },
    updateBrand: (state, action: PayloadAction<Brand>) => {
      const index = state.brands.findIndex(
        (brand) => brand.id === action.payload.id
      );
      if (index !== -1) {
        state.brands[index] = action.payload;
      }
    },
    deleteBrand: (state, action: PayloadAction<number>) => {
      state.brands = state.brands.filter(
        (brand) => brand.id !== action.payload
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
  setBrands,
  addBrand,
  updateBrand,
  deleteBrand,
  setLoading,
  setError,
} = brandlice.actions;
export default brandlice.reducer;
