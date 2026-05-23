import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // ADD TO CART (SMART VERSION)
    const addToCart = (product) => {
        setCart((prevCart) => {
            const exists = prevCart.find(
                (item) => item.id === product.id
            );

            // if already exists → increase qty
            if (exists) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: (item.quantity || 1) + (product.quantity || 1),
                        }
                        : item
                );
            }

            // new product
            return [
                ...prevCart,
                {
                    ...product,
                    quantity: product.quantity || 1,
                },
            ];
        });

        setIsCartOpen(true);
    };

    // REMOVE
    const removeFromCart = (productId) => {
        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== productId)
        );
    };

    // CLEAR
    const clearCart = () => setCart([]);

    // TOTAL PRICE (FIXED)
    const getTotalPrice = () => {
        return cart.reduce(
            (total, item) =>
                total + item.price * (item.quantity || 1),
            0
        );
    };

    // TOTAL ITEMS
    const getTotalItems = () => {
        return cart.reduce(
            (total, item) => total + (item.quantity || 1),
            0
        );
    };

    // INCREASE QTY
    const increaseQuantity = (productId) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId
                    ? {
                        ...item,
                        quantity: (item.quantity || 1) + 1,
                    }
                    : item
            )
        );
    };

    // DECREASE QTY
    const decreaseQuantity = (productId) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === productId
                        ? {
                            ...item,
                            quantity: (item.quantity || 1) - 1,
                        }
                        : item
                )
                .filter((item) => (item.quantity || 1) > 0)
        );
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,

                // actions
                addToCart,
                removeFromCart,
                clearCart,

                // totals
                getTotalPrice,
                getTotalItems,

                // quantity
                increaseQuantity,
                decreaseQuantity,

                // drawer control (GLOBAL)
                isCartOpen,
                setIsCartOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;