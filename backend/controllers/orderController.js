import mongoose from "mongoose";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
    const { address, paymentMethod } = req.body;

    const userId = req.user.id;

    try {
        const cart = await Cart.findOne({ userId })
            .populate("items.productId");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        // Prepare order items
        const orderItems = cart.items.map((item) => {
            if (!item.productId) {
                throw new Error("Product not found");
            }

            return {
                productId: item.productId._id,
                quantity: item.quantity,
                price: item.productId.price
            };
        });

        // Calculate total amount
        const totalAmount = orderItems.reduce(
            (sum, item) => sum + item.quantity * item.price,
            0
        );

        // Deduct stock
        for (const item of orderItems) {
            const product = await Product.findOneAndUpdate(
                {
                    _id: item.productId,
                    stock: { $gte: item.quantity }
                },
                {
                    $inc: { stock: -item.quantity }
                },
                {
                    new: true
                }
            );

            if (!product) {
                return res.status(400).json({
                    message: "Insufficient stock for one or more products"
                });
            }
        }

        // Create order
        const order = await Order.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod,
            status: "Placed"
        });

        // Clear cart
        cart.items = [];
        await cart.save();

        return res.status(201).json({
            message: "Order placed successfully",
            orderDetails: order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export const getOrderDetails = async (req, res) => {
    try {
        const { orderId } = req.params;

        // Validate order ID
        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: "Invalid order ID"
            });
        }

        const orderDetails = await Order.findById(orderId).populate('items.productId');

        if (!orderDetails) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        return res.status(200).json({
            message: "Order details fetched successfully",
            orderDetails
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export const getAllCustomerSpecificOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// Admin Routes
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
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

        if (!status || !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.findByIdAndUpdate(
            orderId,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        return res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


export const cancelOrder = async (req, res) => {
    const { reason } = req.body;

    try {
        if (typeof reason !== "string" || !reason.trim()) {
            return res.status(400).json({
                message: "Cancellation reason is required"
            });
        }

        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (!["Placed", "Processing"].includes(order.status)) {
            return res.status(409).json({
                message: "Cancellation is not allowed for this order"
            });
        }

        order.status = "Cancelled";
        order.cancellation.reason = reason.trim();
        order.cancellation.cancelledAt = new Date();

        const updatedOrder = await order.save();

        return res.status(200).json({
            message: "Order cancelled successfully",
            order: updatedOrder
        });

    } catch (error) {
        console.error("Order cancellation failed:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export const createReturnRequest = async (req, res) => {
    const { reason } = req.body;

    try {
        if (typeof reason !== "string" || !reason.trim()) {
            return res.status(400).json({
                message: "Reason is required for return request"
            });
        }

        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.status !== "Delivered") {
            return res.status(409).json({
                message: "Return is only allowed for delivered orders"
            });
        }

        order.status = "Return Requested";
        order.returnRequest.reason = reason.trim();
        order.returnRequest.requestedAt = new Date();
        order.returnRequest.status = "Pending";

        const updatedOrder = await order.save();

        return res.status(200).json({
            message: "Return request submitted successfully",
            updatedOrder
        });

    } catch (error) {
        console.error("Server return request failed:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export const updateReturnRequest = async (req, res) => {
    const { status } = req.body;

    const returnStatusMap = {
        "Return Approved": "Approved",
        "Return Rejected": "Rejected",
        "Returned": "Completed"
    };

    try {
        if (typeof status !== "string" || !status.trim()) {
            return res.status(400).json({
                message: "Valid return request status is required"
            });
        }

        const cleanStatus = status.trim();
        const returnStatus = returnStatusMap[cleanStatus];

        if (!returnStatus) {
            return res.status(400).json({
                message: "This status update is not allowed"
            });
        }

        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const currentReturnStatus = order.returnRequest?.status;
        if (currentReturnStatus !== "Pending" && currentReturnStatus !== "Approved") {
            return res.status(409).json({
                message: "Return request cannot be updated"
            });
        }

        order.status = cleanStatus;
        order.returnRequest.status = returnStatus;

        const updatedOrder = await order.save();

        return res.status(200).json({
            message: returnStatus === "Completed"
                ? "Return completed successfully"
                : "Return status updated successfully",
            updatedOrder
        });

    } catch (error) {
        console.error("Server error: ", error);

        return res.status(500).json({
            message: "Return request update failed",
            error: error.message
        });
    }
};

