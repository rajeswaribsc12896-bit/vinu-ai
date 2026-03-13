import express from 'express';
import { generateCartoon, getGenerationStatus } from '../controllers/cartoonController.js';

const router = express.Router();

router.post('/generate', generateCartoon);
router.get('/status/:jobId', getGenerationStatus);

export default router;
