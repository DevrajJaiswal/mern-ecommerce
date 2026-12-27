import express from 'express';
import { createOrder, getOrderDetails } from '../controllers/orderController.js';

const Router = express.Router();

Router.post('/create', createOrder);

Router.get('/:orderId', getOrderDetails);

export default Router;
