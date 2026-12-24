import mongoose from 'mongoose';

const addressSchema = mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    fullName: String,
    phoneNumber: {
        type: String,
        required: true,
    },
    addressLine: String,
    city: String,
    state: String,
    pincode: String,
    landmark: String
}, { timestamps: true });

const AddresModel = mongoose.model('address', addressSchema);

export default AddresModel;