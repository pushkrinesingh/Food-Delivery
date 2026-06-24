"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  isVeg: boolean;
  imageUrl: string;
}

interface CartContextType {
  cartItems: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  addToCart: (item: Omit<CartItem, "quantity">, resId: string, resName: string) => boolean; // returns true if added, false if restaurant mismatch and cleared
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [restaurantName, setRestaurantName] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cravebite_cart");
    const savedResId = localStorage.getItem("cravebite_cart_resId");
    const savedResName = localStorage.getItem("cravebite_cart_resName");
    const timer = setTimeout(() => {
      if (savedCart) {
        try {
          setCartItems(JSON.parse(savedCart));
        } catch (e) {
          console.error(e);
        }
      }
      if (savedResId) setRestaurantId(savedResId);
      if (savedResName) setRestaurantName(savedResName);
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Save cart to localStorage when state changes
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("cravebite_cart", JSON.stringify(cartItems));
    if (restaurantId) {
      localStorage.setItem("cravebite_cart_resId", restaurantId);
    } else {
      localStorage.removeItem("cravebite_cart_resId");
    }
    if (restaurantName) {
      localStorage.setItem("cravebite_cart_resName", restaurantName);
    } else {
      localStorage.removeItem("cravebite_cart_resName");
    }
  }, [cartItems, restaurantId, restaurantName, mounted]);

  const addToCart = (item: Omit<CartItem, "quantity">, resId: string, resName: string) => {
    // If adding from a different restaurant, clear cart
    if (restaurantId && restaurantId !== resId) {
      if (window.confirm(`Your cart contains items from "${restaurantName}". Would you like to clear your cart and add items from "${resName}" instead?`)) {
        setCartItems([{ ...item, quantity: 1 }]);
        setRestaurantId(resId);
        setRestaurantName(resName);
      } else {
        return false;
      }
    } else {
      setRestaurantId(resId);
      setRestaurantName(resName);
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
    }
    return true;
  };

  const removeFromCart = (itemId: string) => {
    setCartItems((prev) => {
      const updated = prev.filter((item) => item.id !== itemId);
      if (updated.length === 0) {
        setRestaurantId(null);
        setRestaurantName(null);
      }
      return updated;
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurantId(null);
    setRestaurantName(null);
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        restaurantId,
        restaurantName,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
