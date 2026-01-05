import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import colors from 'colors';
import todoRouter from './api/v1/routes/todo.routes.js'
import errorMiddleware from './api/v1/middleware/error.middleware.js';
import { configDotenv } from 'dotenv';

const app = express();
configDotenv();

await connectDB();
app.use(cors("*"));
app.use(express.json());

app.get('/health', (req, res) => {
    res.status(200).json({
        message: 'service is up',
        status: true,
        status_code: 200
    })
})
app.use('/todo/api/v1/', todoRouter);

app.use(errorMiddleware);

app.listen(process.env.APP_PORT, () => {
    console.log(`app listening at port ${process.env.APP_PORT}`);
})