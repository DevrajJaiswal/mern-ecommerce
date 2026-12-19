import express from 'express';

import {addToCart, removeItem, updateItemQuantity, getCart} from '../controllers/cartController.js';

const Router = express.Router();

Router.post('/add', addToCart);

Router.post('/update', updateItemQuantity);

Router.get('/:userId', getCart);

Router.post('/remove', removeItem);

export default Router;