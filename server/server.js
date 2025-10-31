import express from 'express';
import homeRouter from '../routes/home.router.js';
import studentRouter from '../routes/student.router.js';
import {connectAuto} from '../config/db/connect.config.js';
import apiv1Router from '../routes/api.v1.router.js';
import advancedRouter from '../routes/avancedRouter.js';
import orderRouter from `../routes/order.routes.js`;

import env, { validateEnv } from '../config/models/env.config.js';
import processRouter from '../routes/process.router.js';


import logger from '../middleware/logger.middleware.js';
import authRouter from '../routes/auth.router.js';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cookieParser from 'cookie-parser';

import passport from 'passport';
import { initializePassport } from '../config/auth/passport.config.js';

import { engine } from `express-handlebars`;
import path from `path`;
import { fileURLToPath } from `url`;
import { hbsHelpers } from `./hbs.helper.js`;


const app = express();


const PORT = env.PORT || 5000;
const ATLAS = process.env.ATLAS;
const ATLAS_URL = process.env.ATLAS_URL;

app.use(express.json());
app.use(logger);
app.use(cookieParser(`clave_secreta`));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const startServer = async () => {

    validateEnv();

    await connectAuto();

const store = MongoStore.create({
    client: (await import("mongoose")).default.connection.getClient(),
    ttl: 60 * 60,
});

app.use(
    session({
        secret: env.SESSION_SECRET,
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

app.engine(`handlebars`, engine({
    defaultLayout: `main`,
    layoutDir: path.join(__dirname, `../views/layouts`),
    helpers: hbsHelpers,
}))
app.set(`view engine`,  `handlebars`);
app.set(`views`, path.join(__dirname, `../views`));


app.use('/', homeRouter);
app.use('/students', studentRouter);
app.use('/auth', authRouter);

app.use(`/`, orderRouter);


app.use('/api/v1', apiv1Router);
app.use('/advanced', advancedRouter);
app.use('/process', processRouter);

app.use((req, res) => {
    res.status(404).json({ error: "No encontrado" });
})

process.on(`unhandledRejection`, (reason) => {
    console.error('[process] Unhandled Rejection ', reason);
});

process.on(`uncaughtException`, (error) => {
    console.error('[process] Uncaught Exception ', error);
});

process.on(`SIGINT`, () => {
    console.log(`\n[process] SIGINT recibido. Saliendo...`);
    process.exit(0);
});

    app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
}
