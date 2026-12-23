import express, { Router } from "express";

import { handleGenerateNewShortURL, handleAnalyticsandClicks, handleGetURLandUpdate } from "../controllers/url.js";

export const router = express.Router();
 
router.post('/url', handleGenerateNewShortURL);

router.get('/url/analytics/:shortId', handleAnalyticsandClicks);

router.get('/:shortId', handleGetURLandUpdate);