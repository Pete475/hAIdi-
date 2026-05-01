"use strict";
import express from 'express';
import { getSummaries, getMoods } from '../controllers/dashboardController';

const router = express.Router();

// Route to get all entries (e.g., summaries or full list)
router.get('/getsummaries', getSummaries);

// Route to get recent moods
router.get('/getmoods', getMoods);

export default router;
