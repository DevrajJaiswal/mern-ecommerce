import express from 'express';
import {  saveAddrress, getAddresses } from '../controllers/addressController.js';
const router = express.Router();

router.post('/add', saveAddrress);

router.get('/', getAddresses);

export default router;