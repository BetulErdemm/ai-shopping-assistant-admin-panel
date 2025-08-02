import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserFavourite } from "@/types/type";

interface FavouriteState {
  headers: string[];
  favourites: UserFavourite[];
  loading: boolean;
  error: string | null;
}

const initialState: FavouriteState = {
  headers: ["Adı", "Soyadı", "Ürün Sayısı", "Son Güncelleme", "Detay"],
  favourites: [],
  loading: false,
  error: null,
};

const favouriteSlice = createSlice({
  name: "favourite",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setFavourites: (state, action: PayloadAction<UserFavourite[]>) => {
      state.favourites = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setHeaders, setFavourites, setLoading, setError } =
  favouriteSlice.actions;
export default favouriteSlice.reducer;
