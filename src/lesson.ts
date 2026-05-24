import { ILesson } from './interfaces.js';

export class Lesson implements ILesson {
    constructor(
        public readonly id: string,
        public title: string,
        public content: string,
        public order: number
    ) {}
}