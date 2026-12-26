import mongoose from 'mongoose'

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
                required: true,
            },
            quantity: Number,
            price: Number,
        }
    ],
    address: {
        fullName: String,
        phoneNumber: String,
        addressLine: String,
        city: String,
        state: String,
        pincode: Number,
        landmark: String,
    },
    totalAmount: Number,
    paymentMethod: {
        type: String,
        default: 'COD'
    },
    status: {
        type: String,
        default: "Placed"
    },
}, {timestamps: true});

export default mongoose.model('order', orderSchema);