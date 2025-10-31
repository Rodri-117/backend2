import { Router } from "express";
import { requireJwtCookie } from "../middleware/auth.middleware";
const router = Router();


router.get("/", (req, res) => {
    res.status(200).json({message: "Hola desde backend2"});
});

export default router;
