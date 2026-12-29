import express from 'express';
import { cancelOrder, createOrder, createReturnRequest, getAllCustomerSpecificOrders, getAllOrders, getOrderDetails, updateOrderStatus, updateReturnRequest } from '../controllers/orderController.js';

const Router = express.Router();

Router.post('/create', createOrder);

Router.get('/:userId', getAllCustomerSpecificOrders);

Router.put('/cancel/:orderId', cancelOrder);

Router.put('/return/:orderId', createReturnRequest);

Router.put('/return/:orderId/status', updateReturnRequest)

// Commong routes for Admin and Customer
Router.get('/detail/:orderId', getOrderDetails);

// Admin routes
Router.get('/', getAllOrders);

Router.put('/status/:orderId', updateOrderStatus);

export default Router;
