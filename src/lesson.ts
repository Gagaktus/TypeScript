import { ILesson } from './interfaces.js';

// Реализация урока
export class Lesson implements ILesson {
    constructor(
        public readonly id: string,
        public title: string,
        public content: string,
        public order: number
    ) {}
}