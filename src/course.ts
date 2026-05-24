import { ICourse, ILesson, IHomework, IUser } from './interfaces.js';

// Курс содержит уроки, студентов, домашние задания (композиция)
export class Course implements ICourse {
    public lessons: ILesson[] = [];
    public students: IUser[] = [];
    public homeworks: IHomework[] = [];

    constructor(
        public readonly id: string,
        public title: string,
        public description: string,
        public category: string,
        public teacherId: string
    ) {}

    // Добавление урока с проверкой дубликатов
    addLesson(lesson: ILesson): void {
        if (this.lessons.some(l => l.id === lesson.id)) {
            throw new Error(`Lesson ${lesson.id} already exists`);
        }
        this.lessons.push(lesson);
        this.lessons.sort((a,b) => a.order - b.order);
    }

    removeLesson(lessonId: string): void {
        this.lessons = this.lessons.filter(l => l.id !== lessonId);
    }

    addStudent(student: IUser): void {
        if (!this.students.some(s => s.id === student.id)) {
            this.students.push(student);
        }
    }

    addHomework(homework: IHomework): void {
        this.homeworks.push(homework);
    }

    // Заглушка: реальный расчёт производится в CourseManager
    getAverageScoreForStudent(studentId: string): number {
        return 0;
    }
}