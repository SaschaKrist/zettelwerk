import express, { type Request, type Response } from 'express';
import shoppingListItemsRouter from './entities/shoppingListItems/routes.ts';
const app = express();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});

app.use('/items', shoppingListItemsRouter);

export default app;
