import { ICourse, IUser } from './interfaces.js';
import { Submission } from './submission.js';
import { SubmissionStatus } from './enums.js';

// Менеджер – единственный экземпляр (Singleton)
export class CourseManager {
    private static instance: CourseManager;
    private courses: Map<string, ICourse> = new Map();
    private users: Map<string, IUser> = new Map();
    private submissions: Map<string, Submission> = new Map();

    private constructor() {} // приватный конструктор

    static getInstance(): CourseManager {
        if (!CourseManager.instance) {
            CourseManager.instance = new CourseManager();
        }
        return CourseManager.instance;
    }

    // Generic-метод для поиска по массиву
    findById<T extends { id: string }>(items: T[], id: string): T | undefined {
        return items.find(item => item.id === id);
    }

    // Управление пользователями
    addUser(user: IUser): void {
        if (this.users.has(user.id)) throw new Error("User already exists");
        this.users.set(user.id, user);
    }

    getUser(id: string): IUser | undefined {
        return this.users.get(id);
    }

    // Управление курсами
    addCourse(course: ICourse): void {
        if (this.courses.has(course.id)) throw new Error("Course already exists");
        this.courses.set(course.id, course);
    }

    getCourse(id: string): ICourse | undefined {
        return this.courses.get(id);
    }

    getCoursesByCategory(category: string): ICourse[] {
        return Array.from(this.courses.values()).filter(c => c.category === category);
    }

    // Зачисление студента на курс
    enrollStudentToCourse(studentId: string, courseId: string): void {
        const student = this.users.get(studentId);
        const course = this.courses.get(courseId);
        if (!student || student.getRole() !== "Student") throw new Error("Invalid student");
        if (!course) throw new Error("Course not found");
        course.addStudent(student);
    }

    // Назначение домашнего задания курсу
    assignHomeworkToCourse(homework: any, courseId: string): void {
        const course = this.courses.get(courseId);
        if (!course) throw new Error("Course not found");
        course.addHomework(homework);
    }

    // Студент сдаёт домашку
    submitHomework(studentId: string, homeworkId: string, answer: string): Submission {
        const submission = new Submission(`sub_${Date.now()}`, studentId, homeworkId, answer);
        this.submissions.set(submission.id, submission);
        return submission;
    }

    // Проверка домашнего задания (только учитель)
    gradeSubmission(submissionId: string, teacherId: string, score: number, feedback: string): void {
        const teacher = this.users.get(teacherId);
        if (!teacher || teacher.getRole() !== "Teacher") throw new Error("Only teachers can grade");
        const submission = this.submissions.get(submissionId);
        if (!submission) throw new Error("Submission not found");
        if (score < 0 || score > 100) throw new Error("Score must be between 0 and 100");
        submission.status = SubmissionStatus.GRADED;
        submission.score = score;
        submission.feedback = feedback;
        submission.gradedAt = new Date();
    }

    // Получить все сдачи по домашнему заданию
    getSubmissionsForHomework(homeworkId: string): Submission[] {
        return Array.from(this.submissions.values()).filter(s => s.homeworkId === homeworkId);
    }

    // Рейтинг студента по всем курсам (средний балл за проверенные домашки)
    getStudentAverageScore(studentId: string): Record<string, number> {
        const averages: Record<string, number> = {};
        for (const course of this.courses.values()) {
            const submissions = Array.from(this.submissions.values()).filter(
                s => s.studentId === studentId && course.homeworks.some(h => h.id === s.homeworkId)
            );
            const graded = submissions.filter(s => s.status === SubmissionStatus.GRADED && s.score !== null);
            if (graded.length === 0) continue;
            const sum = graded.reduce((acc, s) => acc + (s.score as number), 0);
            averages[course.title] = sum / graded.length;
        }
        return averages;
    }
}