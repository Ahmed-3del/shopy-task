import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { CartItem, Product } from '@/types/types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existingIndex = state.items.findIndex((item) => item.id === product.id);
      if (existingIndex !== -1) {
        const updatedItem = {
          ...state.items[existingIndex],
          quantity: state.items[existingIndex].quantity + 1,
        };
        state.items[existingIndex] = updatedItem;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    }
    ,
    removeProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items?.filter((item) => item.id !== action.payload);
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items?.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items?.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items?.filter((i) => i.id !== action.payload);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addProduct, removeProduct, incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart?.items || [];
export const selectCartTotal = (state: RootState) =>
  state.cart?.items?.reduce((total, item) => total + item.price * item.quantity, 0) || 0;
export const selectCartItemCount = (state: RootState) =>
  state.cart?.items?.reduce((count, item) => count + item.quantity, 0) || 0;

export default cartSlice.reducer;
