import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../../api/axios.js";

export default function AdminOrderDetails() {
    const token = localStorage.getItem("token");
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const orderStatuses = [
        "Placed",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
        "Return Requested",
        "Return Approved",
        "Return Rejected",
        "Returned"
    ];

    useEffect(() => {
        if (!token) {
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

                const orderDetails = res.data.orderDetails || null;

                setOrder(orderDetails);
                setSelectedStatus(orderDetails?.status || "");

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
    }, [orderId, token, navigate]);

    // Update Order Status
    const handleStatusUpdate = async () => {
        if (!selectedStatus || selectedStatus === order.status) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to change the order status to ${selectedStatus}?`
        );

        if (!confirmed) return;

        try {
            setUpdating(true);
            setError("");
            setMessage("");

            const endPoint = selectedStatus.startsWith("Return")
                ? `/admin/orders/return/${orderId}/status`
                : `/admin/orders/status/${orderId}`

            const res = await api.put(endPoint, {
                status: selectedStatus
            });

            setOrder((prev) => ({
                ...prev,
                status: res.data.order?.status || selectedStatus
            }));

            setMessage("Order status updated successfully.");

        } catch (error) {
            console.error("Order status update failed:", error);

            setError(
                error.response?.data?.message ||
                "Unable to update order status."
            );

            setSelectedStatus(order.status);

        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Fetching order details...
            </div>
        );
    }

    if (error && !order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-600">{error}</p>

                <button
                    onClick={() => navigate("/admin/orders")}
                    className="bg-black text-white px-5 py-2 rounded-lg cursor-pointer"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Order not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-6">

                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="text-sm text-blue-600 mb-4 cursor-pointer"
                    >
                        ← Back to Orders
                    </button>

                    <h1 className="text-2xl font-bold text-gray-800">
                        Admin Order Details
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Order ID: #{order._id}
                    </p>

                </div>

                {/* Order Information */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <h2 className="text-lg font-semibold mb-5">
                        Order Information
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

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

                {/* Return Request Information */}
                {order.returnRequest?.status !== "Not Requested" && (
                    <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                        <h2 className="text-lg font-semibold mb-4">
                            Return Request Information
                        </h2>

                        <div className="space-y-3 text-sm">

                            <p>
                                <span className="text-gray-500">Reason: </span>
                                {order.returnRequest?.reason || "N/A"}
                            </p>

                            <p>
                                <span className="text-gray-500">Requested At: </span>
                                {order.returnRequest?.requestedAt
                                    ? new Date(order.returnRequest.requestedAt).toLocaleString("en-IN")
                                    : "N/A"}
                            </p>

                            <p>
                                <span className="text-gray-500">Return Status: </span>
                                <span className="font-medium">
                                    {order.returnRequest?.status}
                                </span>
                            </p>

                        </div>

                    </div>
                )}

                {/* Update Order Status */}
                <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

                    <h2 className="text-lg font-semibold mb-4">
                        Update Order Status
                    </h2>

                    {message && (
                        <p className="text-green-600 text-sm mb-4">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="text-red-600 text-sm mb-4">
                            {error}
                        </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">

                        <select
                            value={selectedStatus}
                            onChange={(e) => {
                                setSelectedStatus(e.target.value);
                                setMessage("");
                            }}
                            disabled={updating}
                            className="border border-gray-300 rounded-lg px-4 py-2 outline-none cursor-pointer"
                        >
                            {orderStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleStatusUpdate}
                            disabled={
                                updating ||
                                selectedStatus === order.status
                            }
                            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg cursor-pointer disabled:cursor-not-allowed"
                        >
                            {updating ? "Updating..." : "Update Status"}
                        </button>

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

                                    <h3 className="font-medium text-gray-800 hover:text-blue-600">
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
