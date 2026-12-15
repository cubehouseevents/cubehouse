import express from 'express';

// db connection import
import connectDB from './config/mongodb.config.js';

// router imports
import defaultRouter from './router/default.router.js'
import userRouter from './router/user.router.js';
import emailRouter from './router/email.router.js';
import avatarRouter from './router/avatar.router.js';

const app = express();

// LAYER TO SURPASS VERCEL PROXY
app.set('trust proxy', 1)

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }))

// db connection
app.use(async (req, res, next) => {
    try {
        await connectDB()
        console.log(`✔️ db connected successfully.`)
        next();
    } catch (error) {
        console.error(`❌ db connection failed.`)
        next(error)
    }
})

// router registration
app.use('/api/v1', defaultRouter);
app.use('/api/v1', userRouter);
app.use('/api/v1', emailRouter);
app.use('/api/v1', avatarRouter);

export default app;
