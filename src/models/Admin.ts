import { User } from "./User";

export class Admin extends User {
    override getRole(): string {
        return "Admin";
    }
}