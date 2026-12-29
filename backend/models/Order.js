import mongoose from 'mongoose';

const orderSchema = mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },

    items: [
        {
            productId: {
                type: mongoose.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            quantity: Number,
            price: Number
        }
    ],

    address: {
        fullName: String,
        phoneNumber: String,
        addressLine: String,
        city: String,
        state: String,
        pincode: Number,
        landmark: String
    },

    totalAmount: Number,

    paymentMethod: {
        type: String,
        default: 'COD'
    },

    status: {
        type: String,
        enum: [
            "Placed",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
            "Return Requested",
            "Return Approved",
            "Return Rejected",
            "Returned"
        ],
        default: "Placed"
    },

    cancellation: {
        reason: {
            type: String,
            default: null
        },

        cancelledAt: {
            type: Date,
            default: null
        }
    },

    returnRequest: {
        reason: {
            type: String,
            default: null
        },

        requestedAt: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: [
                "Not Requested",
                "Pending",
                "Approved",
                "Rejected",
                "Completed"
            ],
            default: "Not Requested"
        }
    }

}, { timestamps: true });

export default mongoose.model('order', orderSchema);