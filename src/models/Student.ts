import { User } from "./User";

export class Student extends User {
    constructor(
        id: number,
        name: string,
        email: string,
        private course: string
    ) {
        super(id, name, email);
    }

    getCourse(): string {
        return this.course;
    }

    override getRole(): string {
        return "Student";
    }
    
    updateCourse(course: string): void {
        this.course = course;
    }
}