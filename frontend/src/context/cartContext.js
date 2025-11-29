import React, { createContext, useState, useContext } from "react";

// Create Cart Context
const CartContext = createContext();

// Cart Provider Component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add dish to cart
  const addToCart = (dish) => {
    setCart((prevCart) => [...prevCart, dish]);
  };

  // Remove dish from cart
  const removeFromCart = (dishId) => {
    setCart((prevCart) => prevCart.filter((dish) => dish.dish_id !== dishId));
  };

  // Clear all items from cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook for using Cart Context
export const useCart = () => useContext(CartContext);
