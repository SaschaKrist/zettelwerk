import { type Request, type Response } from 'express';

import service from './service.ts';

const getItems = async (req: Request, res: Response) => {
    const items = await service.getItems();
    res.json(items);
};

export { getItems };
