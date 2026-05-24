import { UserRole, DifficultyLevel, SubmissionStatus } from './enums.js';

// Интерфейс пользователя
export interface IUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    getRole(): UserRole;
}

// Интерфейс урока
export interface ILesson {
    id: string;
    title: string;
    content: string;
    order: number;          // порядок в курсе
}

// Интерфейс домашнего задания
export interface IHomework {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    difficulty: DifficultyLevel;
    maxScore: number;
}

// Интерфейс попытки сдачи
export interface ISubmission {
    id: string;
    studentId: string;
    homeworkId: string;
    answer: string;
    status: SubmissionStatus;
    score: number | null;
    feedback: string | null;
    submittedAt: Date;
    gradedAt: Date | null;
}

// Интерфейс курса
export interface ICourse {
    id: string;
    title: string;
    description: string;
    category: string;
    teacherId: string;
    lessons: ILesson[];
    students: IUser[];
    homeworks: IHomework[];
    addLesson(lesson: ILesson): void;
    removeLesson(lessonId: string): void;
    addStudent(student: IUser): void;
    addHomework(homework: IHomework): void;
    getAverageScoreForStudent(studentId: string): number;
}