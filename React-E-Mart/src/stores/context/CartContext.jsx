import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [wishlistItems, setWishlistItems] = useState([]);
    const [orders, setOrders] = useState(() => {
        const localData = localStorage.getItem('orderHistory');
        return localData ? JSON.parse(localData) : [];
    });

    const addToCart = (item) => {
        const isItemInCart = cartItems.find((cartItem) => cartItem.id === item.id && cartItem.image === item.image);
        if (isItemInCart) {
            return; // Prevent adding the same item to the cart again
        }
        setCartItems([...cartItems, { ...item, quantity: 1 }]);
    };

    const removeFromCart = (item) => {
        setCartItems(cartItems.filter(cartItem => cartItem.id !== item.id || cartItem.image !== item.image));
    };

    const addToWishlist = (item) => {
        if (!wishlistItems.some(w => w.id === item.id && w.image === item.image)) {
            setWishlistItems([...wishlistItems, item]);
        }
    };

    const removeFromWishlist = (item) => {
        setWishlistItems(wishlistItems.filter(wItem => wItem.id !== item.id || wItem.image !== item.image));
    };

    const incrementQuantity = (item) => {
        setCartItems(cartItems.map((cartItem) => 
            cartItem.id === item.id && cartItem.image === item.image
                ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
                : cartItem
        ));
    };

    const decrementQuantity = (item) => {
        setCartItems(cartItems.map((cartItem) => 
            cartItem.id === item.id && cartItem.image === item.image && (cartItem.quantity || 1) > 1
                ? { ...cartItem, quantity: cartItem.quantity - 1 }
                : cartItem
        ));
    };

    const addOrderToHistory = (order) => {
        const updatedOrders = [...orders, order];
        setOrders(updatedOrders);
        localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    };

    const placeOrder = () => {
        if (cartItems.length > 0) {
            setCartItems([]); // Clear the cart
            return true; // Indicate success
        }
        return false; // Indicate failure (empty cart)
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, wishlistItems, addToWishlist, removeFromWishlist, orders, addOrderToHistory, placeOrder, incrementQuantity, decrementQuantity }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
};