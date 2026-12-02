import express from "express";
import { StudentRepository } from "./repositories/StudentRepository";
import { StudentService } from "./services/StudentService";
import { StudentController } from "./controllers/StudentController";
import studentRoutes from "./routes/studentRoutes";

const app = express();
const PORT = 3000;

app.use(express.json());

// Manual Dependency Injection
const studentRepository = new StudentRepository();
const studentService = new StudentService(studentRepository);
const studentController = new StudentController(studentService);

// Routes
app.use("/students", studentRoutes(studentController));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});