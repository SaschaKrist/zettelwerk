export interface Item {
    _id?: string;
    name: string;
    bought: boolean;
    createdAt: Date;
}

export interface ItemDocument extends Item, Document { }
