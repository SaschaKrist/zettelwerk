import model from './model.ts';
import { type Item } from './types.ts';

const getItems = async (): Promise<Item[]> => {
    return await model.find().lean<Item[]>().exec();
};

const addItem = async (newItem: Item): Promise<Item> => {
    return await new model(newItem).save();
};

const updateItem = async (
    itemId: Item['_id'],
    updatedData: Partial<Item>,
): Promise<Item | null> => {
    return model
        .findByIdAndUpdate(itemId, updatedData, {
            new: true,
        })
        .lean<Item>()
        .exec();
};

const deleteItem = async (itemId: Item['_id']): Promise<void> => {
    await model.findByIdAndDelete(itemId).exec();
};

export default { getItems, addItem, updateItem, deleteItem };
