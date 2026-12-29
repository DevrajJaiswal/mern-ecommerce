import express from 'express';
import { createOrder, getAllCustomerSpecificOrders, getAllOrders, getOrderDetails, updateOrderStatus } from '../controllers/orderController.js';

const Router = express.Router();

Router.post('/create', createOrder);

Router.get('/:userId', getAllCustomerSpecificOrders);

// Commong routes for Admin and Customer
Router.get('/detail/:orderId', getOrderDetails);

// Admin routes
Router.get('/', getAllOrders);

Router.put('/status/:orderId', updateOrderStatus);

export default Router;
