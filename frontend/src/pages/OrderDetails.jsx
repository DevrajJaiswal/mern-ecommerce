
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../api/axios.js";

export default function OrderDetails() {
    const userId = localStorage.getItem("userId");
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [error, setError] = useState("");
    const [actionMessage, setActionMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        if (!orderId) {
            setError("Invalid order ID.");
            setLoading(false);
            return;
        }

        const loadOrder = async () => {
            try {
                setError("");
                setLoading(true);

                const res = await api.get(`/orders/detail/${orderId}`);

                setOrder(res.data.orderDetails || null);
            } catch (error) {
                console.error("Order fetching failed:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch order details."
                );
            } finally {
                setLoading(false);
            }
        };

        loadOrder();
    }, [orderId, userId, navigate]);

    // Cancel Order
    const handleCancelOrder = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) return;

        try {
            setActionLoading(true);
            setActionMessage("");

            await api.put(`/orders/cancel/${orderId}`, {reason: "No Reason"});

            setOrder((prev) => ({
                ...prev,
                status: "Cancelled"
            }));

            setActionMessage("Your order has been cancelled successfully.");
        } catch (error) {
            console.error("Order cancellation failed:", error);

            setActionMessage(
                error.response?.data?.message ||
                "Unable to cancel your order."
            );
        } finally {
            setActionLoading(false);
        }
    };

    // Return Order
    const handleReturnOrder = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to request a return for this order?"
        );

        if (!confirmed) return;

        try {
            setActionLoading(true);
            setActionMessage("");

            await api.put(`/orders/return/${orderId}`, {reason: "No Reason"});

            setOrder((prev) => ({
                ...prev,
                status: "Return Requested"
            }));

            setActionMessage("Your return request has been submitted successfully.");
        } catch (error) {
            console.error("Return request failed:", error);

            setActionMessage(
                error.response?.data?.message ||
                "Unable to submit your return request."
            );
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">
                    Fetching order details...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-600">{error}</p>

                <button
                    onClick={() => navigate("/orders")}
                    className="bg-black text-white px-5 py-2 rounded-lg cursor-pointer"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h2 className="text-xl font-semibold">
                    Order Details Not Found
                </h2>

                <button
                    onClick={() => navigate("/orders")}
                    className="bg-black text-white px-5 py-2 rounded-lg cursor-pointer"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate("/orders")}
                        className="text-sm text-blue-600 mb-4 cursor-pointer"
                    >
                        ← Back to Orders
                    </button>

                    <h1 className="text-2xl font-bold text-gray-800">
                        Order Details
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Order ID: #{order._id}
                    </p>
                </div>

                {/* Order Information */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <div className="flex flex-wrap justify-between gap-4">

                        <div>
                            <p className="text-sm text-gray-500">
                                Order Date
                            </p>

                            <p className="font-medium mt-1">
                                {order.createdAt
                                    ? new Date(order.createdAt).toLocaleDateString("en-IN")
                                    : "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Order Status
                            </p>

                            <span className="inline-block mt-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                                {order.status}
                            </span>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Payment Method
                            </p>

                            <p className="font-medium mt-1">
                                {order.paymentMethod}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Customer Actions */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <h2 className="text-lg font-semibold mb-4">
                        Order Actions
                    </h2>

                    {actionMessage && (
                        <p className="text-sm mb-4 text-blue-600">
                            {actionMessage}
                        </p>
                    )}

                    <div className="flex flex-wrap gap-3">

                        {(order.status === "Placed" ||
                            order.status === "Processing") && (
                                <button
                                    onClick={handleCancelOrder}
                                    disabled={actionLoading}
                                    className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg cursor-pointer disabled:cursor-not-allowed"
                                >
                                    {actionLoading ? "Please wait..." : "Cancel Order"}
                                </button>
                            )}

                        {order.status === "Delivered" && (
                            <button
                                onClick={handleReturnOrder}
                                disabled={actionLoading}
                                className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg cursor-pointer disabled:cursor-not-allowed"
                            >
                                {actionLoading ? "Please wait..." : "Return Order"}
                            </button>
                        )}

                        {order.status === "Return Requested" && (
                            <p className="text-orange-600">
                                Your return request is under review.
                            </p>
                        )}

                        {order.status === "Cancelled" && (
                            <p className="text-red-600">
                                This order has been cancelled.
                            </p>
                        )}

                        {order.status === "Returned" && (
                            <p className="text-green-600">
                                This order has been returned.
                            </p>
                        )}

                    </div>
                </div>

                {/* Ordered Products */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <h2 className="text-lg font-semibold mb-5">
                        Ordered Products
                    </h2>

                    <div className="divide-y">

                        {order.items?.map((item) => (
                            <div
                                key={item._id}
                                className="py-4 flex flex-wrap justify-between items-center gap-4"
                            >

                                <div className="flex-1 min-w-0">

                                    <h3 className="font-medium text-gray-800 hover:text-blue-600 transition">
                                        {item.productId?._id ? (
                                            <Link to={`/products/${item.productId._id}`}>
                                                {item.productId.title}
                                            </Link>
                                        ) : (
                                            "Product unavailable"
                                        )}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        Quantity: {item.quantity}
                                    </p>

                                </div>

                                <p className="font-semibold text-gray-800">
                                    ₹{Number(item.price).toLocaleString("en-IN")}
                                </p>

                            </div>
                        ))}

                    </div>

                    <div className="border-t pt-4 mt-2 flex justify-between">
                        <span className="font-semibold text-gray-700">
                            Total Amount
                        </span>

                        <span className="text-xl font-bold text-green-600">
                            ₹{Number(order.totalAmount).toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>
                    </div>

                </div>

                {/* Delivery Address */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <h2 className="text-lg font-semibold mb-4">
                        Delivery Address
                    </h2>

                    <div className="space-y-2 text-sm text-gray-600">

                        <p className="font-semibold text-gray-800">
                            {order.address?.fullName}
                        </p>

                        <p>
                            Phone: {order.address?.phoneNumber}
                        </p>

                        <p>
                            {order.address?.addressLine}
                        </p>

                        {order.address?.landmark && (
                            <p>
                                Landmark: {order.address.landmark}
                            </p>
                        )}

                        <p>
                            {order.address?.city}, {order.address?.state}
                            {" - "}{order.address?.pincode}
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
}
