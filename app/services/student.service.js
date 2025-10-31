import { student } from `../../config/models/student.model.js`



export class StudentService {
    async list() {return student.find()}
    async getById(id) {return student.getById(id)}
    async create(dto) {return student.create(dto)}
    async update(id, dto) {return student.findByIdAndUpdate(id, dto, {new:true})}
    async delete(id) {return !!( await student.findByIdAndDelete(id))}
}