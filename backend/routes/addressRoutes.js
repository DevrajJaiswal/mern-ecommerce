import express from 'express';
import {  saveAddrress, getAddresses } from '../controllers/addressController.js';
const router = express.Router();

router.post('/add', saveAddrress);

router.get('/:userId', getAddresses);

export default router;