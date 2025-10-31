import orderModel from "../../config/models/order.model";
import { orderService as svc } from `../services/order.service.js`

class OrderController {
    async listView(req, res) {
        try{
            const page = Number(req.query.page || 1);
            const limit = Number(req.query.limit || 10);
            const status = req.query.status;
            const data = await svc.list({page, limit, status});
            res.status(200).render("order/index", {
                title: "Ordenes",
                order: data.items,
                pagination: {page: data.page, pages: data.pages, total: data.total, limit: data.limit},
                currentStatus: status || "all",
            });
        } catch(err) {
            console.log("[OrderController.listView]", err)
            res.status(500).json({error: "Error cargando las ordenes"});
        }
    }


    async listJSON(req, res) {
        try{
            const page = Number(req.query.page || 1);
            const limit = Number(req.query.limit || 10);
            const status = req.query.status;
            const data = await svc.list({page, limit, status});
            res.status(200).json(data);
        }catch (err) {
            res.status(500).json({error: err.message})
        }
    }

    async getById(req, res){
        try{
            const o = await svc.get(req.params.id);
            if(!o) return res.status(404).json({error: "Orden no encontrada"});
            res.status(200).json({order: o});
            } catch (err) {
            res.status(500).json({error: err.message})
        }
    }

    async create(req,res){
        try {
            const o = await svc.create(req.body);
            res.status(201).json({order: o});
        } catch (err) {
            res.status(500).json({error: err.message});
        }
    }

    async update(req, res){
        try {
            const o = await svc.update(req.params.id, req.body);
            if(!o) return res.status(404).json({error: "Orden no encontrada"});
            res.status(200).json({order: o});
        } catch (err) {
            res.status(500).json({error: err.message});
        }
    }

    async remove(req, res){
        try {
            const o = await svc.remove(req.params.id);
            if(!o) return res.status(404).json({error: "Orden no encontrada"});
            res.status(204).json();
        } catch (err) {
            res.status(500).json({error: err.message});
        }
    }

    async seed(req, res) {
        try {
            const count = await svc.dao.count();
            if(count > 0) return res.status(200).json ({ message: "Ya hay ordenes, no se generó nada"});
            const sample = [
                {
                    code: "J-117", buyerName: "Jhon", buyerEmail: "jhon@example.com",
                    items: [
                        {title: "Rifle de servicio BR55", qty: 1, unitPrice: 45000},
                        {title: "Rifle de asalto MA5", qty: 1, unitPrice: 35000},
                    ], status: "pending"
                },
                {
                    code: "Je-092", buyerName: "Jerome", buyerEmail: "jerome@example.com",
                    items: [
                        {title: "Rifle de Precisión SRS99-S5 AM", qty: 1, unitPrice: 100000},
                    ], status: "paid"
                }
            ];
            const created = await Promise.all(sample.map( s => svc.create(s)));
            res.status(201).json({inserted: created.length})
        } catch (err) {
            res.status(500).json({error: err.message});
        }
    } 
}

export const orderController = new OrderController();