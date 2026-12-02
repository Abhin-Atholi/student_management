import { Student } from "../models/Student";
import { UpdateStudentRequest } from "./StudentDTO";

export interface IStudentRepository {
    add(student: Student): void;
    findAll(): readonly Student[];
    findById(id: number): Student | undefined;
    update(id: number, data: UpdateStudentRequest): boolean;
    delete(id: number): boolean;
}