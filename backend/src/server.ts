import express, { type Request, type Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

import shoppingListItemsRouter from './entities/shoppingListItems/routes.ts';
const app = express();

app.use(bodyParser.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});

app.use('/items', shoppingListItemsRouter);

export default app;
