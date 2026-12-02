import { Student } from "../models/Student";
import { IStudentRepository } from "../interfaces/IStudentRepository";
import { UpdateStudentRequest } from "../interfaces/StudentDTO";
export class StudentRepository implements IStudentRepository {

    private students: Student[] = [];

    add(student: Student): void {
        this.students.push(student);
    }

    findAll(): readonly Student[] {
        return [...this.students];
    }

    findById(id: number): Student | undefined {
        return this.students.find(student => student.id === id);
    }

    update(id: number, data: UpdateStudentRequest): boolean {
        const student = this.findById(id);

        if (!student) {
            return false;
        }

        student.updateProfile(data.name, data.email);

        if (data.course !== undefined) {
            student.updateCourse(data.course);
        }

        return true;
    }

    delete(id: number): boolean {
        const index = this.students.findIndex(student => student.id === id);

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);
        return true;
    }
}