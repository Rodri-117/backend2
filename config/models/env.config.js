import dotenv, { parse } from 'dotenv';
dotenv.config();

const env = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || `5000`, 10),
    MONGO_TARGET: process.env.MONGO_TARGET || 'local',
    MONGO_LOCAL_URL: process.env.MONGO_LOCAL_URL || ``,
    MONGO_ATLAS_URL: process.env.MONGO_ATLAS_URL || ``,
    ESSION_SECRET: process.env.SESSION_SECRET || ``,
    JWT_SECRET: process.env.JWT_SECRET || ``,

};

export function validateEnv() {
    const missing = [];
    if (!env.SESSION_SECRET) missing.push('SESSION_SECRET');
    if (!env.JWT_SECRET) missing.push('JWT_SECRET');
    if (env.MONGO_TARGET === 'local' && !env.MONGO_LOCAL_URL) missing.push('MONGO_LOCAL_URL');
    if (env.MONGO_TARGET === 'atlas' && !env.MONGO_ATLAS_URL) missing.push('MONGO_ATLAS_URL');
    if (missing.length) {
        console.error(`Faltan las siguientes variables de entorno: ${missing.join(', ')}`);
        process.exit(1);
    }
}

export function getPublicEnv() {
    return {
        NODE_ENV: env.NODE_ENV,
        PORT: env.PORT,
        MONGO_TARGET: env.MONGO_TARGET,
    };
}

export default env;