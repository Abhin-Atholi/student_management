import { Student } from "../models/Student";
import {
    CreateStudentRequest,
    UpdateStudentRequest
} from "./StudentDTO";

export interface IStudentService {
    registerStudent(data: CreateStudentRequest): Student;
    getAllStudents(): Student[];
    getStudentById(id: number): Student | undefined;
    updateStudent(id: number, data: UpdateStudentRequest): boolean;
    deleteStudent(id: number): boolean;
}