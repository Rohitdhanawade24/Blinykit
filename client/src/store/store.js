import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userslice';
import productReducer from '../store/ProductSclice'
import cartReducer from './cartProduct'; // Ensure correct path
import addressReducer from './addressSlice'
import orderReducer from './orderSlice'

export const store=configureStore({
    reducer: {
         user:userReducer,
         product:productReducer,
         cartItem:cartReducer,
         addresses:addressReducer,
         orders: orderReducer
    }
  }) 