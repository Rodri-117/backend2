import express from 'express';
import homeRouter from './routes/home.router.js';
import studentRouter from './routes/student.router.js';
import {connectDB} from './config/db/connect.config.js';
import logger from './middleware/logger.middleware.js';
import userRouter from './routes/user.router.js';
import profileRouter from './routes/profile.router.js';
import authRouter from './routes/auth.router.js';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import passport from 'passport';
import { initializePassport } from './config/auth/passport.config.js';

const app = express();

dotenv.config();

const PORT = process.env.PORT;
const ATLAS = process.env.ATLAS;
const ATLAS_URL = process.env.ATLAS_URL;

app.use(express.json());
app.use(logger);

const startServer = async () => {


const store = MongoStore.create({
    client: (await import("mongoose")).default.connection.getClient(),
    ttl: 60 * 60,
});

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store,
        cookie: {
            maxAge: 1 * 60 * 60 * 1000,
            httpOnly: true,
        },
    })
);

initializePassport();
app.use(passport.initialize());
app.use(passport.session());

app.use('/', homeRouter);
app.use('/students', studentRouter);
app.use('/auth', userRouter);
app.use('/auth/profile', profileRouter);
app.use('/auth', authRouter);


    await connectDB();
    app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
}

await startServer();