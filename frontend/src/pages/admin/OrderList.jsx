
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../../api/axios.js";

export default function OrderList() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        const loadOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await api.get("/admin/orders");

                setOrders(res.data.orders || []);

            } catch (error) {
                console.error("Orders fetch failed:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch orders."
                );

            } finally {
                setLoading(false);
            }
        };

        loadOrders();

    }, [token, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading orders...</p>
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

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Order Management
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage and track all customer orders.
                    </p>
                </div>

                {/* Order Count */}
                <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
                    <p className="text-gray-500 text-sm">
                        Total Orders
                    </p>

                    <h2 className="text-2xl font-bold mt-1">
                        {orders.length}
                    </h2>
                </div>

                {/* Empty State */}
                {orders.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-10 text-center">
                        <h2 className="text-xl font-semibold text-gray-700">
                            No Orders Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            There are currently no customer orders.
                        </p>
                    </div>
                ) : (

                    /* Orders Table */
                    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">

                        <table className="w-full text-sm text-left">

                            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                                <tr>
                                    <th className="px-5 py-4">Order ID</th>
                                    <th className="px-5 py-4">Customer</th>
                                    <th className="px-5 py-4">Date</th>
                                    <th className="px-5 py-4">Items</th>
                                    <th className="px-5 py-4">Amount</th>
                                    <th className="px-5 py-4">Payment</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">

                                {orders.map((order) => (
                                    <tr
                                        key={order._id}
                                        className="hover:bg-gray-50"
                                    >

                                        <td className="px-5 py-4 font-medium text-gray-700">
                                            #{order._id.slice(-8)}
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-800">
                                                {order.address?.fullName}
                                            </p>

                                            <p className="text-gray-500 text-xs mt-1">
                                                {order.address?.phoneNumber}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {order.items?.length || 0}
                                        </td>

                                        <td className="px-5 py-4 font-semibold whitespace-nowrap">
                                            ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                        </td>

                                        <td className="px-5 py-4">
                                            {order.paymentMethod}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                                                {order.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => navigate(`/admin/orders/${order._id}`)}
                                                className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                                            >
                                                View Details
                                            </button>
                                        </td>

                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>
        </div>
    );
}
