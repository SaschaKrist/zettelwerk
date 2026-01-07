import { Router } from 'express';
import { getItems } from './controller.ts';

const router = Router();

router.get('/', getItems);

export default router;
