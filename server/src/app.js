import express from 'express';

// router imports
import defaultRouter from './router/default.router.js'

const app = express();

app.use(express.json());

export default app;