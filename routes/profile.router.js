import { Router } from "express";
import { requiereLogin, alreadylogin }from "../middleware/auth.middleware";

const router = Router();

router.get(`/`, requiereLogin, (req, res) => {
    const { first_name, last_name, email, age } = req.session.user;
    const bienvenida = `Hola, ${first_name} ${last_name}, bienvenido a tu perfil`;
    res.status(200).json({ message : bienvenida, user: { first_name, last_name, email, age} 
    });
});

export default router;