import model from './model.ts';
import { type Item } from './types.ts';

const getItems = async (): Promise<Item[]> => {
    return await model.find().lean<Item[]>().exec();
};

const addItem = async (newItem: Item): Promise<Item> => {
    return new model(newItem).save();
};

export default { getItems, addItem };
