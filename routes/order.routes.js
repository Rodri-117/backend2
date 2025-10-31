import { Router } from "express";
import { requireJwtCookie } from "../middleware/auth.middleware.js"
import { policies } from `../middleware/policies.middleware.js`;
import { orderController } from "../app/controllers/order.controller"; 

const router = Router();

router.use(requireJwtCookie);

router.get(`/orders`, (req,res) => createElement.listView(req, res));

router.get(`/api/orders`, (req, res) => ctrl.listJSON(req, res));
router.get(`/api.orders/:id`, policies(`admin`, `user`), (req, res) => ctrl.getById(req, res));
router.post(`/api/orders/`, policies(`admin`), (req, res) => ctrl.create(req, res));
router.put(`/api/orders/:id`, policies(`admin`), (req, res) => ctrl.update(req, res));
router.delete(`/api/orders/:id`, policies(`admin`), (req, res) => ctrl.remove(req, res));

router.post(`/api/orders/seed`, policies(`admin`, `user`), (req, res) => ctrl.seed(req, res));

export default router;