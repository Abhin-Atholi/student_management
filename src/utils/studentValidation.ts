import { CreateStudentRequest, UpdateStudentRequest } from "../interfaces/StudentDTO";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_UPDATE_FIELDS = ["name", "email", "course"];

function isNonEmptyString(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: unknown): value is string {
    return typeof value === "string" && EMAIL_REGEX.test(value);
}

export function validateCreateStudent(data: any): data is CreateStudentRequest {
    return (
        isNonEmptyString(data?.name) &&
        isValidEmail(data?.email) &&
        isNonEmptyString(data?.course)
    );
}

export function validateUpdateStudent(data: any): data is UpdateStudentRequest {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return false;
    }

    const keys = Object.keys(data);

    if (
        keys.length === 0 ||
        keys.some(key => !ALLOWED_UPDATE_FIELDS.includes(key))
    ) {
        return false;
    }

    if (data.name !== undefined && !isNonEmptyString(data.name)) {
        return false;
    }

    if (data.email !== undefined && !isValidEmail(data.email)) {
        return false;
    }

    if (data.course !== undefined && !isNonEmptyString(data.course)) {
        return false;
    }

    return true;
}