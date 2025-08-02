import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "./slices/adminSlice";
import userReducer from "./slices/userSlice";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";
import saleProductReducer from "./slices/saleProductSlice";
import marketReducer from "./slices/marketSlice";
import brandReducer from "./slices/brandSlice";
import categoryReducer from "./slices/categorySlice";
import userCartReducer from "./slices/userCartSlice";
import userFavouriteReducer from "./slices/userFavouriteSlice";
import productMarketReducer from "./slices/productMarketSlice";

export const store = configureStore({
  reducer: {
    admin: adminReducer,
    user: userReducer,
    auth: authReducer,
    product: productReducer,
    saleProduct: saleProductReducer,
    market: marketReducer,
    brand: brandReducer,
    category: categoryReducer,
    userCarts: userCartReducer,
    userFavourites: userFavouriteReducer,
    productMarket: productMarketReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
