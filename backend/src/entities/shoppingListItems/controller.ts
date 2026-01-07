import { type Request, type Response } from 'express';
import { type Item } from './types.ts';

import service from './service.ts';

export const getItems = async (_req: Request, res: Response) => {
    const items = await service.getItems();
    res.json(items);
};

export const addItem = async (req: Request, res: Response) => {
    const newItem: Item = req.body;
    const addedItem = await service.addItem(newItem);
    res.status(201).json(addedItem);
};

export const updateItem = async (req: Request, res: Response) => {
    const itemId: Item['_id'] = req.params.id;
    const update: Partial<Item> = req.body;
    const updatedItem = await service.updateItem(itemId, update);
    res.json(updatedItem);
};

export const deleteItem = async (req: Request, res: Response) => {
    const itemId: Item['_id'] = req.params.id;
    await service.deleteItem(itemId);
    res.status(204).send();
};
