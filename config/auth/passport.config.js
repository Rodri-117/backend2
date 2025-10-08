import passport from "passport";
import { Strategy as JwtStrategy } from "passport-jwt";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();


function cookieExtractor(req) {
    if (req && req.cookies && req.cookies.access_token) {
        return req.cookies.access_token;
    }
    return null;
}


export function initializePassport() {
    passport.use(`jwt-cookie`, new JwtStrategy(
        {
            jwtFromRequest: cookieExtractor,
            secretOrKey: process.env.JWT_SECRET
        },
        async (payload, done) => {
            try {
                const user = await User.findById(payload.sub).lean();
                if (!user) return done(null, false);
                    return done(null, {_id: user._id, email: user.email, role: user.role});
                } catch (error) {
                    return done(error, false)
                }
        }
    ))
}     

    
