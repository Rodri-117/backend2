import { Router } from "express";
import { User } from "../config/models/user.model";
import bcrypt from "bcrypt";
import passport from "passport";
import jwt from "jsonwebtoken";
import { alreadylogi, requiereLogin, requireRole, requireJWT, alreadylogin } from "../middleware/auth.middleware";    

const router = Router();

router.post(`/register`, alreadylogin, async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;
        if(!first_name || !last_name || !email || !password) {
            return res.status(400).json({error : "Faltan datos"});
        };

        const exist = await User.findOne({ email });
        if(exist) return res.status(400).json({error : "El email ya existe"});
        const hash = await bcrypt.hash(password, 10);

        const user = new User({ first_name, last_name, email, age, password: hash });
        await user.save();
        res.status(201).json({ message: "Usuario registrado", user: user });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




router.post(`/login`, alreadylogin, async (req, res) => {
    passport.authenticate('local', (err, user, info) => {
        if(err) return next(err);
        if(!user) return res.status(401).json({ error: info.message || "Credenciales invalidas" });

        req.login(user, { session: true }, (err2) => {
            if(err2) return next(err2);
            req.session.user = user;
            return res.json({ message: "Login exitoso"});
    })
    })(req, res, next);
    
})

router.post(`/logout`, requiereLogin, (req, res, next) => {
    req.logOut({ keepSessionInfo: true }, (err) => {
        if(err) return next(err);

        if(req.session) {
            req.session.destroy(err2 => {
                if(err2) return next(err2);
                res.clearCookie("connect.sid");
                return res.json({ message: "Logout exitoso"});
            });
        } else {
            res.clearCookie("connect.sid");
            return res.json({ message: "Logout exitoso"});
        }
    })
});

router.get('/me', requiereLogin, (req, res) => {
    res.json({ user: req.session.user  });
})

router.get('/github', passport.authenticate('github', { scope: ["user:email"] }));
router.get('/github/callback',
    passport.authenticate('github', { failureRedirect: '/auth.github/fail' }),
    (req, res) => {
        req.session.user = req.user;
        res.json({ message: "Login con GitHub exitoso", user: req.user });
    })

router.get('/github/fail', (req, res) => res.status(401).json({ error: "Error en autenticacion con GitHub" }));



router.post('/jwt', alreadylogi, async (req, res) => {
    const { email, password } = req.body;
    const u =await User.findOne({ email });
    if(!u || !u.password) return res.status(400).json({ error: "Credenciales invalidas" });
    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(400).json({ error: "Credenciales invalidas" });

    const payload = { sub: String(u._id), email: u.email, role: u.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: "Login con JWT exitoso", token: token });
})


router.get('/jwt/me', requireJWT, async (req, res) => {
    const u = await User.findById(req.jwt.sub).lean();
    if(!u) return res.status(404).json({ error: "Usuario no encontrado" });
    const {first_name, last_name, email, age, role} = u;
    res.json({ user: { first_name, last_name, email, age, role } });
})




export default router;