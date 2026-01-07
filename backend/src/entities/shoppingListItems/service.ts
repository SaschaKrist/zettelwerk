import model from './model.ts';
import { type Item } from './types.ts';

const getItems = async (): Promise<Item[]> => {
    return await model.find().lean<Item[]>().exec();
};

export default { getItems };
