import mongoose, { Schema } from 'mongoose';
import { type ItemDocument } from './types';

const itemSchema = new Schema<ItemDocument>({
    name: { type: String, required: true },
    bought: { type: Boolean, required: true, default: false },
    createdAt: { type: Date, required: true, default: Date.now },
});

export default mongoose.model<ItemDocument>('item', itemSchema, 'items');
