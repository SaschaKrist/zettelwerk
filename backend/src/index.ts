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

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, () => {
    console.log(`Server is running on http://localhost${process.env.PORT ? `:${process.env.PORT}` : ''}`);
});
async function shutdown(code = 0) {
    try {
        console.log('Shutting down...');
        await mongoose.disconnect();
        server.close(() => {
            console.log('Server closed');
            process.exit(code);
        });
        // if server.close doesn't call back in time, fallback:
        setTimeout(() => process.exit(code), 5000).unref();
    } catch (err) {
        console.error('Error during shutdown', err);
        process.exit(1);
    }
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
    shutdown(1);
});
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    shutdown(1);
});



