import { Router } from 'express';
import { getItems, addItem, updateItem } from './controller.ts';

const router = Router();

router.get('/', getItems);
router.post('/', addItem);
router.put('/:id', updateItem);

export default router;
