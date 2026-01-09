import { type Request, type Response } from 'express';
import { type Item } from './types';
import service from './service';

export const getItems = async (_req: Request, res: Response) => {
    try {
        const items = await service.getItems();
        res.json(items);
    } catch (error) {
        console.error('Error retrieving items:', error);
        res.status(500).json({ message: 'Error retrieving items' });
    }
};

export const addItem = async (req: Request, res: Response) => {
    const newItem: Item = req.body;
    try {
        const addedItem = await service.addItem(newItem);
        res.status(201).json(addedItem);
    } catch (error) {
        console.error('Error adding item:', error);
        res.status(500).json({ message: 'Error adding item' });
    }
};

export const updateItem = async (req: Request, res: Response) => {
    try {
        const itemId: Item['_id'] = req.params.id;
        const update: Partial<Item> = req.body;
        const updatedItem = await service.updateItem(itemId, update);
        res.json(updatedItem);
    } catch (error) {
        console.error('Error updating item:', error);
        res.status(500).json({ message: 'Error updating item' });
    }
};

export const deleteItem = async (req: Request, res: Response) => {
    try {
        const itemId: Item['_id'] = req.params.id;
        await service.deleteItem(itemId);
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting item:', error);
        res.status(500).json({ message: 'Error deleting item' });
    }
};
