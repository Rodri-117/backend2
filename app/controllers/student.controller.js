import mongoose from "mongoose";
import { StudentService } from "../services/student.service";
import { toCreateStudentDTO, toUpdateStudentDTO } from "../dto/student.dto";

const service = new StudentService();

export const studenController = {
    list: async(_req, res, next) => {
        try{ res.json(await service.list())} catch (e) {next(e); }
    },
    get: async (req, res, next) => {
        try{
            const { id } = req.params;
            if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({error: "ID invalido"})
            const doc = await service.getById(id);
            return doc ? res.json(doc) : res.status(404).json({error: "El estudiante no existe"}) 
        } catch (e) { next (e); }
    },
    create: async (req, res, next) => {
        try{
            const dto = toCreateStudentDTO(req.body);
            const created = await service.create(dto);
            res.status(201).json({student: created});
        }catch (e) {next (e); }
    },

    update: async (req, res, next) => {
        try{
            const { id } = req.params;
            if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({error: "ID invalido"})
            const dto = toUpdateStudentDTO(req.body);
            const out = await service.update(id, dto);
            return out ? res.json(out) : res.status(404).json({error: "El estudiante no existe"})
            }catch (e) { next(e); }
    },

    remove: async(req, res, next) => {
        try{
            const { id } = req.params;
            if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({error: "ID invalido"});
            const ok = await service.delete(id);
            return ok ? res.status(204).end() : res.status(404).json({error: "El estudiante no existe"})
        } catch (e) {next(e); }
    }
}