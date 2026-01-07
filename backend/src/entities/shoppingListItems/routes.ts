import { Router } from 'express';
import { getItems, addItem } from './controller.ts';

const router = Router();

router.get('/', getItems);
router.post('/', addItem);

export default router;
