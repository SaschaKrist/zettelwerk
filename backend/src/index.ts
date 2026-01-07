import app from './server.ts';
import mongoose from 'mongoose';

const PORT = 3000;
const MONGO_DB_URL = 'mongodb://127.0.0.1/zettel';

mongoose
    .connect(MONGO_DB_URL)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:3000');
});
