
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import api from '../api/axios.js';

export default function Cart() {
    const userId = localStorage.getItem('userId');
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }

        loadCart();
    }, []);

    const loadCart = async () => {
        try {
            const res = await api.get(`/cart/${userId}`);
            setCart(res.data.cart);
        } catch (error) {
            setError(
                error.response?.data?.message || 'Cart load failed'
            );
        } finally {
            setLoading(false);
        }

        window.dispatchEvent(
            new Event('cartUpdated')
        );
    };

    const removeItem = async (productId) => {
        try {
            await api.post('/cart/remove', {
                userId,
                productId,
            });

            await loadCart();
        } catch (error) {
            console.log(
                error.response?.data?.message || 'Remove item failed'
            );
        }
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity <= 0) {
            await removeItem(productId);
            return;
        }

        try {
            await api.post('/cart/update', {
                userId,
                productId,
                quantity,
            });

            await loadCart();
        } catch (error) {
            console.log(
                error.response?.data?.message || 'Quantity update failed'
            );
        }
    };

    if (loading) {
        return <div className="text-center py-10">Loading cart...</div>;
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">{error}</div>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold mb-4">
                    Your cart is empty
                </h2>

                <Link
                    to="/"
                    className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const totalCartAmount = cart.items.reduce(
        (sum, item) =>
            sum + item.productId.price * item.quantity,
        0
    );

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">

            <h1 className="text-3xl font-bold mb-8">
                Shopping Cart
            </h1>

            <div className="space-y-5">

                {cart.items.map((item) => (
                    <div
                        key={item.productId._id}
                        className="flex items-center gap-5 p-5 border rounded-lg shadow-sm"
                    >

                        <img
                            src={item.productId.image}
                            alt={item.productId.title}
                            className="w-24 h-24 object-cover rounded"
                        />

                        <div className="flex-1">

                            <h2 className="font-semibold text-lg">
                                {item.productId.title}
                            </h2>

                            <p className="text-gray-600">
                                ₹{item.productId.price}
                            </p>

                            <div className="flex items-center gap-3 mt-3">

                                <button
                                    onClick={() =>
                                        updateQuantity(
                                            item.productId._id,
                                            item.quantity - 1
                                        )
                                    }
                                    className="px-3 py-1 border rounded"
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        updateQuantity(
                                            item.productId._id,
                                            item.quantity + 1
                                        )
                                    }
                                    className="px-3 py-1 border rounded"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <div className="text-right">

                            <p className="font-bold">
                                ₹{(item.productId.price * item.quantity).toFixed(2)}
                            </p>

                            <button
                                onClick={() =>
                                    removeItem(item.productId._id)
                                }
                                className="text-red-500 mt-3"
                            >
                                Remove
                            </button>

                        </div>

                    </div>
                ))}

            </div>

            <div className="mt-8 p-5 border rounded-lg">

                <div className="flex justify-between text-xl font-bold">
                    <span>Total Amount</span>
                    <span>₹{totalCartAmount}</span>
                </div>

                <button
                    className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 cursor-pointer"
                    onClick={() => navigate('/checkout')}
                >
                    Proceed to Checkout
                </button>

            </div>

        </div>
    );
}
