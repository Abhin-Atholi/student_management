import { Request, Response } from "express";
import { IStudentService } from "../interfaces/IStudentService";
import { CreateStudentRequest, UpdateStudentRequest } from "../interfaces/StudentDTO";
import { toStudentResponse } from "../utils/studentMapper";
import {
    validateCreateStudent,
    validateUpdateStudent
} from "../utils/studentValidation";


export class StudentController {

    constructor(private studentService: IStudentService) {}

    registerStudent = (req: Request, res: Response): void => {
    try {
        const data = req.body;

        if (!validateCreateStudent(data)) {
            res.status(400).json({
                message: "Invalid student data"
            });
            return;
        }

        const student = this.studentService.registerStudent(data);

        res.status(201).json({
            message: "Student registered successfully",
            data: toStudentResponse(student)
        });

    } catch (error) {
        res.status(400).json({
            message: error instanceof Error ? error.message : "Something went wrong"
        });
    }
};

    getAllStudents = (req: Request, res: Response): void => {
        const students = this.studentService.getAllStudents();

        res.status(200).json({
            data: students.map(toStudentResponse)
        });
    };

    getStudentById = (req: Request, res: Response): void => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Invalid student ID"
        });
        return;
}

        const student = this.studentService.getStudentById(id);

        if (!student) {
            res.status(404).json({
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            data: toStudentResponse(student)
        });
    };

    updateStudent = (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Invalid student ID"
        });
        return;
    }

    const data = req.body;

    if (!validateUpdateStudent(data)) {
        res.status(400).json({
            message: "Invalid update data"
        });
        return;
    }

    const updated = this.studentService.updateStudent(id, data);

    if (!updated) {
        res.status(404).json({
            message: "Student not found"
        });
        return;
    }

    res.status(200).json({
        message: "Student updated successfully"
    });
};

    deleteStudent = (req: Request, res: Response): void => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Invalid student ID"
        });
        return;
        }

        const deleted = this.studentService.deleteStudent(id);

        if (!deleted) {
            res.status(404).json({
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    };
}