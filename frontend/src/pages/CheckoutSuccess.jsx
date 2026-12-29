import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api/axios.js";

export default function CheckoutSuccess() {
    const userId = localStorage.getItem("userId");
    const { orderId } = useParams();

    const [orderDetails, setOrderDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        const loadOrderDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await api.get(`/orders/detail/${orderId}`);

                setOrderDetails(res.data.orderDetails);

            } catch (error) {
                console.error(
                    "Order details fetch failed",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch order details."
                );

            } finally {
                setLoading(false);
            }
        };

        if (orderId) {
            loadOrderDetails();
        } else {
            setError("Invalid order ID.");
            setLoading(false);
        }

    }, [orderId, userId, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg text-gray-600">
                    Loading order details...
                </p>
            </div>
        );
    }

    if (error || !orderDetails) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-bold text-red-600">
                    Unable to load order
                </h2>

                <p className="text-gray-600">
                    {error || "Order details not found."}
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="bg-black text-white px-6 py-3 rounded-lg"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-xl rounded-xl shadow-md p-6 sm:p-8">

                {/* Success Message */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl text-green-600">
                            ✓
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        Order Placed Successfully!
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Thank you for shopping with us.
                    </p>

                </div>

                {/* Order Information */}
                <div className="border rounded-lg p-5 mb-6">

                    <h3 className="font-semibold text-lg mb-4">
                        Order Summary
                    </h3>

                    <div className="flex justify-between mb-3">
                        <span className="text-gray-500">Order ID</span>
                        <span className="font-medium break-all text-right">
                            {orderDetails._id}
                        </span>
                    </div>

                    <div className="flex justify-between mb-3">
                        <span className="text-gray-500">Customer</span>
                        <span className="font-medium">
                            {orderDetails.address?.fullName}
                        </span>
                    </div>

                    <div className="flex justify-between mb-3">
                        <span className="text-gray-500">Payment Method</span>
                        <span className="font-medium">
                            {orderDetails.paymentMethod}
                        </span>
                    </div>

                    <div className="flex justify-between pt-3 border-t">
                        <span className="font-semibold">Total Amount</span>
                        <span className="font-bold text-green-600">
                            ₹{orderDetails.totalAmount}
                        </span>
                    </div>

                </div>

                {/* Delivery Address */}
                <div className="border rounded-xl p-5 mb-6">

                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">
                            Delivery Address
                        </h3>

                        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                            Delivery Location
                        </span>
                    </div>

                    <div className="space-y-2">

                        <p className="font-semibold text-gray-800">
                            {orderDetails.address?.fullName}
                        </p>

                        <p className="text-gray-600 text-sm flex items-center gap-2">
                            <span>📞</span>
                            {orderDetails.address?.phoneNumber}
                        </p>

                        <p className="text-gray-600 text-sm">
                            {orderDetails.address?.addressLine}
                        </p>

                        {orderDetails.address?.landmark && (
                            <p className="text-gray-600 text-sm">
                                Near: {orderDetails.address.landmark}
                            </p>
                        )}

                        <p className="text-gray-600 text-sm">
                            {orderDetails.address?.city},
                            {" "}
                            {orderDetails.address?.state}
                            {" - "}
                            {orderDetails.address?.pincode}
                        </p>

                    </div>

                </div>

                {/* Action */}
                <button
                    onClick={() => navigate("/")}
                    className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition cursor-pointer"
                >
                    Continue Shopping
                </button>

            </div>
        </div>
    );
}
