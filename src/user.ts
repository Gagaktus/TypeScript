import { IUser } from './interfaces.js';
import { UserRole } from './enums.js';

// Абстрактный класс – реализует частичное поведение пользователя
export abstract class User implements IUser {
    constructor(
        public readonly id: string,
        public name: string,
        public email: string,
        public readonly role: UserRole
    ) {}

    // Полиморфный метод – будет переопределён в наследниках при необходимости
    getRole(): UserRole {
        return this.role;
    }

    // Простая валидация email (инкапсуляция)
    validateEmail(): boolean {
        const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        return re.test(this.email);
    }
}

// Наследование: Student расширяет User
export class Student extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.STUDENT);
    }
}

// Наследование: Teacher
export class Teacher extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.TEACHER);
    }
}

// Наследование: Admin
export class Admin extends User {
    constructor(id: string, name: string, email: string) {
        super(id, name, email, UserRole.ADMIN);
    }
}