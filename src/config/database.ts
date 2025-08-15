import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoUri = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB_NAME;

if (!mongoUri || !dbName) {
    throw new Error('Missing MongoDB connection settings in .env');
}

export const connectMongo = async () => {
    try {
        await mongoose.connect(mongoUri, { dbName });
        console.log(`Connected to MongoDB database: ${dbName}`);
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};
