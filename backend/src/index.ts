import app from './server';
import mongoose from 'mongoose';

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


app.listen(process.env.PORT, () => {
    console.log('Server is running on http://localhost:3000');
});

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);



