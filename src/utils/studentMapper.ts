import { Student } from "../models/Student";
import { StudentResponse } from "../interfaces/StudentDTO";

export function toStudentResponse(student: Student): StudentResponse {
    return {
        id: student.id,
        name: student.getName(),
        email: student.getEmail(),
        course: student.getCourse()
    };
}