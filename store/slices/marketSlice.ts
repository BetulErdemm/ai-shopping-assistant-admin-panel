import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Market } from "@/types/type";

interface MarketState {
  headers: string[];
  markets: Market[];
  loading: boolean;
  error: string | null;
}

const initialState: MarketState = {
  headers: [
    "Market Logo",
    "Market Adı",
    "Konumu",
    "Telefon Numarası",
    "Admin Adı",
    "İşlemler",
  ],
  markets: [],
  loading: false,
  error: null,
};

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setHeaders: (state, action: PayloadAction<string[]>) => {
      state.headers = action.payload;
    },
    setMarkets: (state, action: PayloadAction<Market[]>) => {
      state.markets = action.payload;
    },
    addMarket: (state, action: PayloadAction<Market>) => {
      state.markets = [...state.markets, action.payload];
    },
    updateMarket: (state, action: PayloadAction<Market>) => {
      const index = state.markets.findIndex(
        (market) => market.id === action.payload.id
      );
      if (index !== -1) {
        state.markets[index] = action.payload;
      }
    },
    deleteMarket: (state, action: PayloadAction<number>) => {
      state.markets = state.markets.filter(
        (market) => market.id !== action.payload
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
  setMarkets,
  addMarket,
  updateMarket,
  deleteMarket,
  setLoading,
  setError,
} = marketSlice.actions;
export default marketSlice.reducer;
