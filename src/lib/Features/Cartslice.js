import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartlist: [], // Fetched products will be stored here
};

const SliceCart = createSlice({
    name: 'Cartslice',
    initialState,
    reducers: {
      setcartProducts: (state, action) => {
        const existingProduct = state.cartlist.find(item => item.id === action.payload.id);
        if (existingProduct) {
            existingProduct.quantity += 1; // If product exists, increase quantity
        } else {
            state.cartlist.push({ ...action.payload, quantity: 1 }); // Add new product with quantity = 1
        }
    },
      increaseQuantity: (state, action) => {
        const product = state.cartlist.find(item => item.id === action.payload);
        if (product) {
            product.quantity += 1;
        }
    },
    decreaseQuantity: (state, action) => {
      const product = state.cartlist.find(item => item.id === action.payload);
      if (product && product.quantity > 1) {
          product.quantity -= 1;
      }
  },
  removeProduct: (state, action) => {
    state.cartlist = state.cartlist.filter(item => item.id !== action.payload);
},
clearCart: (state) => {
    state.cartlist = []; // 🛒 Cart ko empty kar raha hai
  },
    },
});
export const { setcartProducts,increaseQuantity,decreaseQuantity,removeProduct,clearCart } = SliceCart.actions;
export default SliceCart.reducer;