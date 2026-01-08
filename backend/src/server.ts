import express, { type Request, type Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

import shoppingListItemsRouter from './entities/shoppingListItems/routes.ts';
const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(helmet());
app.disable('x-powered-by');

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});

app.use('/items', shoppingListItemsRouter);

export default app;
