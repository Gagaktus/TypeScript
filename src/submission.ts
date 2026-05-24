import { ISubmission } from './interfaces.js';
import { SubmissionStatus } from './enums.js';

// Попытка сдачи домашнего задания
export class Submission implements ISubmission {
    public status: SubmissionStatus = SubmissionStatus.PENDING;
    public score: number | null = null;
    public feedback: string | null = null;
    public gradedAt: Date | null = null;

    constructor(
        public readonly id: string,
        public readonly studentId: string,
        public readonly homeworkId: string,
        public answer: string,
        public readonly submittedAt: Date = new Date()
    ) {}
}