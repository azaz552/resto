// src/App.js
import React from "react";
import { CartProvider } from "./context/CartContext";
import Menu from "./components/Menu";
import "./App.css";
function App() {
  return (
    <CartProvider>
      <div>
        <h1>Restaurant App</h1>
        <Menu />
      </div>
    </CartProvider>
  );
}

export default App;
