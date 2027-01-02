import express from 'express';
import { getAllOrders, getOrderDetails, updateOrderStatus, updateReturnRequest } from '../../controllers/orderController.js';

const Router = express.Router();

Router.get('/', getAllOrders);

Router.put('/return/:orderId/status', updateReturnRequest)

Router.get('/detail/:orderId', getOrderDetails);

Router.put('/status/:orderId', updateOrderStatus);

export default Router;
