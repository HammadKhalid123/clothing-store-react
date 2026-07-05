import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage use karega
import { combineReducers } from "redux";

import Productslice from "./lib/Features/Productslice";
import Sliderproduct from "./lib/Features/Sliderproduct";
import SliceCart from "./lib/Features/Cartslice";
import CategoriesSlice from "./lib/Features/CategoriesSlice";
import Likeslice from "./lib/Features/Likeslice";

// Persistent configuration
const persistConfig = {
  key: "root",
  storage,
};

// Reducers ko combine kar rahe hain
const rootReducer = combineReducers({
  products: Productslice,
  Sliderslice: Sliderproduct,
  cartSlice: SliceCart,
  categories: CategoriesSlice,
  likes:Likeslice,
});

// Reducers ko persist karna
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store configure karna
const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);

export default store;
