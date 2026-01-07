import { Types } from 'mongoose';

export interface Item {
    _id?: Types.ObjectId;
    name: string;
    bought: boolean;
    createdAt: Date;
}
