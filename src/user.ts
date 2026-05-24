import { IUser } from './interfaces.js';
import { UserRole } from './enums.js';

export abstract class User implements IUser {
    constructor(
        public readonly id: string,
        public name: string,
        public email: string,
        public readonly role: UserRole
    ) {}

    getRole(): UserRole {
        return this.role;
    }

    validateEmail(): boolean {
        const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        return re.test(this.email);
    }
}

export class Student extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.STUDENT);
    }
}

export class Teacher extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.TEACHER);
    }
}

export class Admin extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.ADMIN);
    }
}