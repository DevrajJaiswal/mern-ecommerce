import Cart from '../models/Cart.js';

export const addToCart = async (req, res) => {
    try {
        const { productId } = req.body;

        const userId = req.user.id;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = await Cart.create({
                userId, items: [
                    { productId, quantity: 1 }
                ]
            });

            return res.status(200).json({ message: 'Item added to cart successfully' });
        }

        let item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (item) {
            item.quantity += 1;
        } else {
            cart.items.push({ productId, quantity: 1 })
        }

        await cart.save();

        return res.status(200).json({ message: 'Item added to cart successfully' })

    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error });
    }
}

export const updateItemQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const userId = req.user.id;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        item.quantity = quantity;

        await cart.save();
        return res.status(200).json({ message: 'Quantity updated successfully' });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
}

export const getCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart) {
            return res.status(200).json({
                message: "Cart is empty",
                cart: {
                    items: []
                }
            });
        }

        return res.status(200).json({ message: 'success', cart });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error })
    }
}

export const removeItem = async (req, res) => {
    try {
        const { productId } = req.body;

        const userId = req.user.id;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();

        return res.status(200).json({ message: 'Item removed successfully', cart });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error })
    }
}
