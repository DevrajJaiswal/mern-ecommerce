import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios.js";

export default function OrderHistory() {
    const userId = localStorage.getItem("userId");

    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        const loadOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await api.get(`/orders/${userId}`);

                setOrders(res.data.orders || []);

            } catch (error) {
                console.error("Order fetching failed:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch your orders."
                );

            } finally {
                setLoading(false);
            }
        };

        loadOrders();

    }, [userId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Loading your orders...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Track and manage your recent orders.
                    </p>
                </div>

                {/* Empty State */}
                {orders.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-sm p-10 text-center">

                        <h2 className="text-xl font-semibold text-gray-800">
                            No Orders Yet
                        </h2>

                        <p className="text-gray-500 mt-2 mb-5">
                            You haven't placed any orders yet.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
                        >
                            Start Shopping
                        </button>

                    </div>

                ) : (

                    /* Orders List */
                    <div className="space-y-5">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow-sm border p-5 sm:p-6"
                            >

                                {/* Order Header */}
                                <div className="flex flex-wrap justify-between gap-3 border-b pb-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order ID
                                        </p>

                                        <p className="font-semibold text-gray-800">
                                            #{order._id.slice(-8)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order Date
                                        </p>

                                        <p className="font-medium text-gray-800">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order Status
                                        </p>

                                        <span className="inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                            {order.status}
                                        </span>
                                    </div>

                                </div>

                                {/* Order Details */}
                                <div className="flex flex-wrap justify-between items-center gap-4 pt-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Items
                                        </p>

                                        <p className="font-medium text-gray-800">
                                            {order.items?.length || 0} Products
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total Amount
                                        </p>

                                        <p className="text-lg font-bold text-gray-800">
                                            ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate(`/orders/${order._id}`)}
                                        className="border border-gray-300 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition cursor-pointer"
                                    >
                                        View Details
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}
