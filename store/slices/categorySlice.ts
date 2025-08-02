import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Category } from "@/types/type";

interface CategoryState {
  headers: string[];
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  headers: ["Kategori Resmi", "Kategori Adı", "İşlemler"],
  categories: [],
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories = [...state.categories, action.payload];
    },
    updateCategory: (state, action: PayloadAction<Category>) => {
      const index = state.categories.findIndex(
        (category) => category.id === action.payload.id
      );
      if (index != -1) {
        state.categories[index] = action.payload;
      }
    },
    deleteCategory: (state, action: PayloadAction<number>) => {
      state.categories = state.categories.filter(
        (category) => category.id !== action.payload
      );
    },
    setCategoryLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setCategoryError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setHeaders,
  setCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  setCategoryLoading,
  setCategoryError,
} = categorySlice.actions;
export default categorySlice.reducer;
