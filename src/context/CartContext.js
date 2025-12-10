// src/context/CartContext.js
import React, { createContext, useReducer, useContext } from "react";

const initialState = {
  items: [], // { name, price, quantity, stock }
  total: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      const index = state.items.findIndex(
        (item) => item.name === action.payload.name
      );
      if (index !== -1) {
        // Vérifier le stock
        if (state.items[index].quantity < state.items[index].stock) {
          const newItems = [...state.items];
          newItems[index].quantity += 1;
          return {
            ...state,
            items: newItems,
            total: state.total + action.payload.price,
          };
        } else {
          alert("Stock insuffisant !");
          return state;
        }
      } else {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
          total: state.total + action.payload.price,
        };
      }

    case "REMOVE_ITEM":
      const itemToRemove = state.items[action.payload];
      if (!itemToRemove) return state;
      if (itemToRemove.quantity > 1) {
        const newItems = [...state.items];
        newItems[action.payload].quantity -= 1;
        return {
          ...state,
          items: newItems,
          total: state.total - itemToRemove.price,
        };
      } else {
        const filteredItems = state.items.filter(
          (_, index) => index !== action.payload
        );
        return {
          ...state,
          items: filteredItems,
          total: state.total - itemToRemove.price,
        };
      }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

const CartContext = createContext();

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
