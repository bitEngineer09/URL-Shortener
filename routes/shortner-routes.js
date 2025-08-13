import express from 'express';
import { getShortnerPage, postURLShortner, redirectToShortLink } from '../controllers/shortner-controller.js';

const router = express.Router();

router.get('/', getShortnerPage);
router.post('/', postURLShortner);
router.get('/:shortCode', redirectToShortLink);

export default router;
