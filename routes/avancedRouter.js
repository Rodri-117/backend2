import CustomRouter from "./_customRouter";
import { requireJwtCookie } from "../middleware/auth.middleware";
import { policies } from "../middleware/policies.middleware.js";
import { studernt } from "../config/models/student.model.js";

const router = new CustomRouter({mergeParams: true});


router.params(`id`, async (req, res, next, id) => {
    try{
        const s = await student.findById(id).lean();
        req.studentLoader = s || null;
    } catch (_){
        req.studentLoader = null
    }
    next();
})


router.get(`/students/:id`, requireJwtCookie, policies('admin', 'user'), (req, res) => {
    if(!req.studentLoeader) return res.status(404).json ({error: "Estudiante no encontrado"});
    res.status(200).json({loadedByParams: true, student: req.studentLoader});
})


router.group(`v1`, (v1) => {
    v1.get(`/ping`, (req, res) => res.json({ok: true, version: 'v1'}))
})

router.group(`/students/:id`, (sub) => {
    sub.get(`/courses`, requireJwtCookie, (req, res) => {
        res.json({
            studentId: req.params.id,
            note: "Lista de cursos del estudiante",
            courses: ["Curso 1", "Curso 2", "Curso 3"]

            
        })
    });
})

router.get(`/boom`, async (req, res) => {
    throw new Error("Prueba manejo de errores!!");
});

export default router.router;