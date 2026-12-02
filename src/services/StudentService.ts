import { Student } from "../models/Student";
import { IStudentRepository } from "../interfaces/IStudentRepository";
import { IStudentService } from "../interfaces/IStudentService";
import {
    CreateStudentRequest,
    UpdateStudentRequest
} from "../interfaces/StudentDTO";

export class StudentService implements IStudentService {

    constructor(private studentRepository: IStudentRepository) {}

    registerStudent(data: CreateStudentRequest): Student {
        if (!data.name || !data.email || !data.course) {
            throw new Error("All fields are required");
        }

        const student = new Student(
            Date.now(),
            data.name,
            data.email,
            data.course
        );

        this.studentRepository.add(student);

        return student;
    }

    getAllStudents(): Student[] {
        return this.studentRepository.findAll();
    }

    getStudentById(id: number): Student | undefined {
        return this.studentRepository.findById(id);
    }

    updateStudent(id: number, data: UpdateStudentRequest): boolean {
        return this.studentRepository.update(id, data);
    }

    deleteStudent(id: number): boolean {
        return this.studentRepository.delete(id);
    }
}