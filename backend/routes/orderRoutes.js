import express from 'express';
import { createOrder } from '../controllers/orderController.js';

const Router = express.Router();

Router.post('/create', createOrder);

export default Router;
