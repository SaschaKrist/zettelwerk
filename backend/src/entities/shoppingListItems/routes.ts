import { Router, type Request, type Response, type NextFunction } from 'express';
import { getItems, addItem, updateItem, deleteItem } from './controller';
import mongoose from 'mongoose';

const router = Router();

router.get('/', getItems);
router.post('/', addItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

router.param('id', (_req: Request, res: Response, next: NextFunction, id: string) => {
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ message: 'Invalid item ID' });
    }
    next();
});

export default router;
