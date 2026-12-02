import { Student } from "../models/Student";
import { IStudentRepository } from "../interfaces/IStudentRepository";
import { IStudentService } from "../interfaces/IStudentService";
import {
    CreateStudentRequest,
    UpdateStudentRequest
} from "../interfaces/StudentDTO";

export class StudentService implements IStudentService {
    private nextId = 1;

    constructor(private studentRepository: IStudentRepository) {}

    registerStudent(data: CreateStudentRequest): Student {
        if (!data.name?.trim() || !data.email?.trim() || !data.course?.trim()) {
            throw new Error("All fields are required");
        }

        const student = new Student(
            this.nextId++,
            data.name,
            data.email,
            data.course
        );

        this.studentRepository.add(student);

        return student;
    }

    getAllStudents(): readonly Student[] {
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