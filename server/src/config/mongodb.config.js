import mongoose from 'mongoose';
import dotenv from 'dotenv/config'

const globalMongoose = globalThis;

const cached = globalMongoose.mongooseConnection || (globalMongoose.mongooseCOnnection = {
    connection: null,
    promise: null
})

const MONGODB_CONNECTION_STRING = String(process.env.MONGODB_CONNECTION_STRING);

const connectDB = async (connectionString = MONGODB_CONNECTION_STRING) => {
    if (!connectionString) {
        throw new Error(`Missing DB configurations.`)
    }

    if (cached.connection) {
        return cached.connection;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(connectionString, {
            bufferCommands: false,
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000
        })
    }

    try {
        cached.connection  = await cached.promise;
        return cached.connection;
    } catch (error) {
        cached.promise = null;
        throw error;
    }
} 

export default connectDB;