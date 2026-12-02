import { CreateStudentRequest, UpdateStudentRequest } from "../interfaces/StudentDTO";

export function validateCreateStudent(data: any): data is CreateStudentRequest {
    return (
        typeof data?.name === "string" &&
        data.name.trim().length > 0 &&
        typeof data?.email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
        typeof data?.course === "string" &&
        data.course.trim().length > 0
    );
}

export function validateUpdateStudent(data: any): data is UpdateStudentRequest {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return false;
    }

    const allowedFields = ["name", "email", "course"];

    if (Object.keys(data).length === 0 ||
        Object.keys(data).some(key => !allowedFields.includes(key))) {
        return false;
    }

    if (data.name !== undefined &&
        (typeof data.name !== "string" || !data.name.trim())) {
        return false;
    }

    if (data.email !== undefined &&
        (typeof data.email !== "string" ||
         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) {
        return false;
    }

    if (data.course !== undefined &&
        (typeof data.course !== "string" || !data.course.trim())) {
        return false;
    }

    return true;
}