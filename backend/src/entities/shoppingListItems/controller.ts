import { type Request, type Response } from 'express';
import { type Item } from './types.ts';
import service from './service.ts';

export const getItems = async (_req: Request, res: Response) => {
    try {
        const items = await service.getItems();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving items', error });
    }
};

export const addItem = async (req: Request, res: Response) => {
    const newItem: Item = req.body;
    try {
        const addedItem = await service.addItem(newItem);
        res.status(201).json(addedItem);
    } catch (error) {
        res.status(500).json({ message: 'Error adding item', error });
    }
};

export const updateItem = async (req: Request, res: Response) => {
    try {
        const itemId: Item['_id'] = req.params.id;
        const update: Partial<Item> = req.body;
        const updatedItem = await service.updateItem(itemId, update);
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error });
    }
};

export const deleteItem = async (req: Request, res: Response) => {
    try {
        const itemId: Item['_id'] = req.params.id;
        await service.deleteItem(itemId);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting item', error });
    }
};
