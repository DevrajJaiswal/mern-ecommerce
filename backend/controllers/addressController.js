import Address from "../models/Address.js";

export const saveAddrress = async (req, res) => {
    try {
        const { userId, fullName, phoneNumber, addressLine, city, state, pincode, landmark } = req.body;

        const address = await Address.create({ userId, fullName, phoneNumber, addressLine, city, state, pincode, landmark });

        return res.status(201).json({ message: 'Address saved successfully', address });
    } catch (error) {
        return res.status(500).json({ message: 'Error saving address', error });
    }
}

export const getAddresses = async (req, res) => {
    try {
        const address = await Address.find({ userId: req.params.userId });

        if (address.length === 0) {
            return res.status(404).json({ message: 'address not found' });
        }

        return res.status(200).json({ message: 'Address successfully found', address })
    } catch (error) {
        return res.status(500).json({ message: 'Address fetch failed', error })
    }
}
