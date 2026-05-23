import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import {
    X,
    Plus,
    Minus,
    Trash2,
    ShoppingBag,
} from "lucide-react";

const CartDrawer = () => {
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        getTotalPrice,
    } = useContext(CartContext);

    return (
        <>
            {/* BACKDROP */}
            <div
                onClick={() => setIsCartOpen(false)}
                className={`fixed inset-0 bg-black/40 z-40 transition ${isCartOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }`}
            />

            {/* DRAWER */}
            <div
                className={`fixed top-0 right-0 h-full w-[360px] bg-white z-50 shadow-2xl transition-transform duration-500 flex flex-col ${isCartOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                    }`}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="font-bold text-lg">
                        Your Cart
                    </h2>

                    <button
                        onClick={() => setIsCartOpen(false)}
                    >
                        <X />
                    </button>
                </div>

                {/* ITEMS */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <ShoppingBag size={40} />
                            <p className="mt-2">
                                Cart is empty
                            </p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-3 bg-gray-50 p-3 rounded-xl"
                            >
                                <img
                                    src={item.image}
                                    className="w-14 h-14 rounded-lg object-cover"
                                />

                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold">
                                        {item.name}
                                    </h3>

                                    <p className="text-sm font-bold">
                                        ${item.price}
                                    </p>

                                    {/* QTY */}
                                    <div className="flex items-center gap-2 mt-2">
                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.id)
                                            }
                                        >
                                            <Minus size={14} />
                                        </button>

                                        <span>
                                            {item.quantity || 1}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.id)
                                            }
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                    className="text-red-500"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* FOOTER */}
                <div className="p-4 border-t">
                    <div className="flex justify-between mb-3">
                        <span>Total</span>
                        <span className="font-bold">
                            ${getTotalPrice().toFixed(2)}
                        </span>
                    </div>

                    <button className="w-full bg-black text-white py-3 rounded-xl">
                        Checkout
                    </button>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;