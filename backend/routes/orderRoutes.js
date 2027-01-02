import express from 'express';
import { cancelOrder, createOrder, createReturnRequest, getMyOrders, getOrderDetails } from '../controllers/orderController.js';

const Router = express.Router();

Router.post('/create', createOrder);

Router.put('/cancel/:orderId', cancelOrder);

Router.put('/return/:orderId', createReturnRequest);

Router.get('/detail/:orderId', getOrderDetails);

Router.get('/', getMyOrders);


export default Router;
