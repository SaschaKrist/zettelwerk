import express, { type Request, type Response,type Errback } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

import shoppingListItemsRouter from './entities/shoppingListItems/routes';
const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(helmet());
app.disable('x-powered-by');

app.get('/health', (_req: Request, res: Response) => {
    res.send('OK');
});

app.use('/items', shoppingListItemsRouter);

app.use((err: Errback, _req: Request, res: Response) => {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
});

export default app;
