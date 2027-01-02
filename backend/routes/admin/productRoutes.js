import express from 'express'

import { createProduct, getProductById, getAllProducts, updateProduct, deleteProduct } from '../../controllers/productController.js'

const router = new express.Router();

router.post('/add', createProduct);

router.get('/', getAllProducts);

router.get('/edit/:id', getProductById);

router.put('/update/:id', updateProduct);

router.delete('/delete/:id', deleteProduct);

export default router;