import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import likeReducer from "./likeSlice"; // ❤️ layk slice

const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    likes: likeReducer, // <-- shu qatorda ro‘yxatdan o‘tkazyapmiz
  },
});

export default store;
