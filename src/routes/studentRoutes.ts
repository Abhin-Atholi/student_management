import { Router } from "express";
import { StudentController } from "../controllers/StudentController";

const studentRoutes = (controller: StudentController): Router => {
    const router = Router();

    router.post("/", controller.registerStudent);
    router.get("/", controller.getAllStudents);
    router.get("/:id", controller.getStudentById);
    router.patch("/:id", controller.updateStudent);
    router.delete("/:id", controller.deleteStudent);

    return router;
};

export default studentRoutes;