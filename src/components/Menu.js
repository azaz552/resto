// src/components/Menu.js
import React from "react";
import { useCart } from "../context/CartContext";

const Menu = () => {
  const { state, dispatch } = useCart();

  const dishes = [
    { name: "Pizza", price: 10, stock: 5 },
    { name: "Burger", price: 8, stock: 3 },
    { name: "Salade", price: 6, stock: 10 },
  ];

  return (
    <div>
      <h2>Menu</h2>
      <ul>
        {dishes.map((dish, index) => (
          <li key={index}>
            {dish.name} - ${dish.price} (Stock: {dish.stock})
            <button
              onClick={() =>
                dispatch({ type: "ADD_ITEM", payload: dish })
              }
            >
              Ajouter
            </button>
          </li>
        ))}
      </ul>

      <h3>Panier</h3>
      <ul>
        {state.items.map((item, index) => (
            <li key={index}>
            {item.name} - ${item.price} x {item.quantity}
            <div>
                <button className="quantity-btn" onClick={() => dispatch({ type: "REMOVE_ITEM", payload: index })}>-</button>
                <button className="quantity-btn" onClick={() => dispatch({ type: "ADD_ITEM", payload: item })}>+</button>
            </div>
            </li>
        ))}
      </ul>
      <p>Total: ${state.total}</p>
      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>Vider le panier</button>
    </div>
  );
};

export default Menu;
