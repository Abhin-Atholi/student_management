export abstract class User {
    constructor(
        public readonly id: number,
        protected name: string,
        protected email: string
    ) {}

    getName(): string {
        return this.name;
    }

    getEmail(): string {
        return this.email;
    }

    abstract getRole(): string;
    
    updateProfile(name?: string, email?: string): void {
        if (name !== undefined) this.name = name;
        if (email !== undefined) this.email = email;
    }
}