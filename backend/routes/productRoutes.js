import express from 'express'

import { createProduct, getProduct, getProducts, updateProduct, deleteProduct } from '../controllers/productController.js'

const router = new express.Router();

router.post('/add', createProduct);

router.get('/', getProducts);

router.get('/edit/:id', getProduct);

router.put('/update/:id', updateProduct);

router.delete('/delete/:id', deleteProduct);

export default router;