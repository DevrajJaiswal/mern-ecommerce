
import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useNavigate } from "react-router";

export default function Checkout() {
    const userId = localStorage.getItem("userId");

    const [address, setAddress] = useState([]);
    const [cart, setCart] = useState(null);
    const [selectedAddress, setSelectedAddress] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }

        const fetchCheckoutDetails = async () => {
            try {
                const [cartRes, addressRes] = await Promise.all([
                    api.get(`/cart/${userId}`),
                    api.get(`/address/${userId}`)
                ]);

                if (cartRes.data.cart.items.length === 0) {
                    navigate('/');
                }

                setCart(cartRes.data.cart);
                setAddress(addressRes.data.address);
                setSelectedAddress(addressRes.data.address[0]._id);
            } catch (error) {
                console.error("Checkout details fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCheckoutDetails();
    }, [userId]);

    const placeOrder = async () => {
        if (!selectedAddress) {
            alert("Please select a delivery address");
            return;
        }

        setLoading(true);

        const addr = address.find((addr) => addr._id === selectedAddress);

        try {
            const res = await api.post('/orders/create', {
                userId,
                address: addr,
                paymentMethod: "COD"
            });

            if (res.status === 201) {
                const orderDetail = res.data.orderDetails;

                window.dispatchEvent(new Event('cartUpdated'));

                navigate(`/checkout/success/${orderDetail._id}`, {
                    state: { orderDetail }
                });
            }

        } catch (error) {
            console.error(
                'Order placing failed:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message || 'Order placing failed'
            );

        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading...</div>;
    }

    if (!cart) {
        return <div className="p-6 text-center">Unable to load cart details.</div>;
    }

    const totalAmount = cart.items.reduce(
        (sum, item) => sum + item.productId.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-3xl space-y-6">

                <h1 className="text-2xl font-bold text-gray-800">
                    Checkout
                </h1>

                {/* Delivery Address */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Select Delivery Address
                        </h2>

                        <button
                            onClick={() => window.location.href = "/checkout-address"}
                            className="text-sm font-medium text-blue-600 hover:underline cursor-pointer"
                        >
                            + Add New Address
                        </button>
                    </div>

                    {address.length === 0 ? (
                        <p className="text-sm text-gray-500">
                            No saved addresses found. Please add an address.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {address.map((addr) => (
                                <label
                                    key={addr._id}
                                    className={`flex cursor-pointer gap-3 rounded-lg border p-4 transition ${selectedAddress === addr._id
                                        ? "border-blue-500 bg-blue-50"
                                        : "border-gray-200 hover:border-gray-400"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="address"
                                        value={addr._id}
                                        checked={selectedAddress === addr._id}
                                        onChange={() => setSelectedAddress(addr._id)}
                                        className="mt-1"
                                    />

                                    <div className="text-sm text-gray-700">
                                        <p className="font-semibold text-gray-900">
                                            {addr.fullName}
                                        </p>

                                        <p>{addr.phoneNumber}</p>
                                        <p>{addr.addressLine}</p>

                                        <p>
                                            {addr.city}, {addr.state} - {addr.pincode}
                                        </p>

                                        {addr.landmark && (
                                            <p>Landmark: {addr.landmark}</p>
                                        )}
                                    </div>
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Order Summary */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                        Order Summary
                    </h2>

                    <div className="space-y-3">
                        {cart.items.map((item) => (
                            <div
                                key={item._id}
                                className="flex justify-between gap-4 text-sm"
                            >
                                <span className="text-gray-600">
                                    {item.productId?.title} x {item.quantity}
                                </span>

                                <span className="font-medium text-gray-800">
                                    ₹{item.productId
                                        ? item.productId.price * item.quantity
                                        : 0}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="my-4 border-t border-gray-200" />

                    <div className="flex justify-between text-lg font-bold">
                        <span>Total Amount</span>
                        <span>₹{totalAmount}</span>
                    </div>
                </div>

                {/* Payment */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-3 text-lg font-semibold text-gray-800">
                        Payment Method
                    </h2>

                    <p className="text-sm text-gray-600">
                        Cash on Delivery (COD)
                    </p>
                </div>

                <button
                    onClick={placeOrder}
                    disabled={address.length === 0}
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                    Place Order (COD)
                </button>

            </div>
        </div>
    );
}
