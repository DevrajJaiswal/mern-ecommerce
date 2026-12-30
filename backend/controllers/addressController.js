import Address from "../models/Address.js";

export const saveAddrress = async (req, res) => {
    try {
        const { fullName, phoneNumber, addressLine, city, state, pincode, landmark } = req.body;

        const userId = req.user.id;

        const address = await Address.create({ userId, fullName, phoneNumber, addressLine, city, state, pincode, landmark });

        return res.status(201).json({ message: 'Address saved successfully', address });
    } catch (error) {
        return res.status(500).json({ message: 'Error saving address', error });
    }
}

export const getAddresses = async (req, res) => {
    try {
        const userId = req.user.id;

        const address = await Address.find({ userId});

        return res.status(200).json({ message: 'Address successfully found', address })
    } catch (error) {
        return res.status(500).json({ message: 'Address fetch failed', error })
    }
}
