export function requiereLogin(req, res, next) {
    if (!req.session.user){
        return res.status(401).json({ error: "No autorizado" });
    }
    next();
}

export function alreadylogin(req, res, next) {
    if (req.session.user){
        return res.status(403).json({ error: "Ya iniciaste sesión" });
    }
    next();
}


export function requireRole(role) {
    return (req, res, next) => {
        const user = req.session?.user || req.user;
        if (!user) return res.status(401).json({ error: "No autorizado" });
        if (user.role !== role) return res.status(403).json({ error: "No tienes permiso para realizar esta acción" });
        next();
    };
}

export function requireJWT(req, res, next) {
    const header = req.header.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: "No autorizado" });
    try {
        req.jwt = jwt.verify(token, process.env.JWT_SECRET);
    }catch(error){
        return res.status(401).json({ error: "Token inválido" });
    }
}