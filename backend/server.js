import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import adminAuthRoutes from "./routes/admin/authRoutes.js";
import productRoutes from './routes/productRoutes.js';
import adminProductRoutes from './routes/admin/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import addressRoute from "./routes/addressRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import adminOrderRouter from "./routes/admin/orderRoutes.js";
import { protect, protectAdmin } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/products', protectAdmin, adminProductRoutes);
app.use('/api/products', protect, productRoutes);
app.use('/api/cart', protect, cartRoutes);
app.use('/api/address', protect, addressRoute);
app.use('/api/orders', protect, orderRouter);
app.use('/api/admin/orders', protectAdmin, adminOrderRouter);
connectDB();

app.get('/', (req, res) => {
    res.send('Server is running...');
});

app.get('/health', (req, res) => {
    res.send(`Server is running on port ${process.env.PORT || 5000}`);
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});