import mongoose, { Document, Schema } from 'mongoose';

const item = new Schema({
    name: { type: String, required: true },
    bought: { type: Boolean, required: true, default: false },
    createdAt: { type: Date, required: true, default: Date.now },
});

export default mongoose.model<Document>('item', item, 'items');
