import Redis from 'ioredis';
import dotenv from 'dotenv/config';

const REDIS_URL = String(process.env.REDIS_URL);

if (!REDIS_URL) {
    throw new Error(`Missing cache db configurations.`)
}

const globalRedis = globalThis;

if (!globalRedis.redisClient) {
    const client = new Redis(REDIS_URL, {
        maxRetriesPerRequest: 1,
        enableReadyCheck: false,
        connectTimeout: 5000,
        lazyConeect: true
    })

    client.on("error", (error) => {
        console.error(`Cached db error:\n${error.message}`)
    })

    globalRedis.redisClient = client;
}

export default globalRedis.redisClient;