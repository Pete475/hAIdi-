"use strict";
import express from 'express';
import { createEntry, getEntries } from '../controllers/journalController';

const router = express.Router();

router.post('/', createEntry); //
router.get('/', getEntries); //

export default router;