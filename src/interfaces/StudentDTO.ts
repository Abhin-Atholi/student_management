export interface StudentFields {
    name: string;
    email: string;
    course: string;
}

// Data required when registering a student
export type CreateStudentRequest = Pick<
    StudentFields,
    "name" | "email" | "course"
>;

// Fields allowed during an update
export type UpdateStudentRequest = Partial<
    Pick<StudentFields, "name" | "email" | "course">
>;

// Data returned by the API
export type StudentResponse = Readonly<{
    id: number;
    name: string;
    email: string;
    course: string;
}>;