import app from './server';
import mongoose from 'mongoose';

if (!process.env.MONGO_DB_URL) {
    console.error('MONGO_DB_URL is not defined in environment variables');
    process.exit(1);
}

mongoose
    .connect(process.env.MONGO_DB_URL as string)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

async function cleanup(): Promise<void> {
    try {
        await mongoose.connection.close();
        console.log('Mongoose connection closed');
        process.exit(0);
    } catch (err) {
        console.error('Error closing Mongoose connection', err);
        process.exit(1);
    }
}
app.listen(process.env.PORT || 3000 , () => {
        console.log(`Server is running on http://localhost${process.env.PORT ? `:${process.env.PORT}` : ''}`);
    });

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);



