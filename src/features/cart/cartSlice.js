import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  cart: [],
  // cart: [
  //   {
  //     pizzaId: 16,
  //     name: "margereta",
  //     quantity: 2,
  //     unitPrice: 20,
  //     totalPrice: 32,
  //   },
  // ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const newItem = action.payload;
      const exitingItem = state.cart.find(
        (item) => item.pizzaId === newItem.pizzaId,
      );

      if (exitingItem) {
        exitingItem.quantity++;
        exitingItem.totalPrice = newItem.unitPrice++;
      } else {
        // payload = newItem
        state.cart.push({
          ...newItem,
          quantity: 1,
          totalPrice: newItem.unitPrice,
        });
      }
    },
    deleteItem(state, action) {
      // payload = pizzaId
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    increaseQuantityItem(state, action) {
      // payload = pizzaId
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseQuantityItem(state, action) {
      // payload = pizzaId
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;

      if (item.quantity === 0) cartSlice.caseReducers.deleteItem(state, action);
    },
    clearItem(state) {
      state.cart = [];
    },
  },
});

export const {
  addItem,
  deleteItem,
  increaseQuantityItem,
  decreaseQuantityItem,
  clearItem,
} = cartSlice.actions;
export default cartSlice.reducer;

export const getCart = (state) => state.cart.cart;

export const getTotalQuantity = (state) =>
  state.cart.cart.reduce((sum, item) => sum + item.quantity, 0);

export const getTotalPrice = (state) =>
  state.cart.cart.reduce((sum, item) => sum + item.totalPrice, 0);

//get quantity of each pizza
export const getQuantityCartById = (id) => (state) =>
  state.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;

// Search=======
// reselect for performance optimaization with useSelector;
