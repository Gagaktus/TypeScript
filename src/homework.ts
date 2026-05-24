import { IHomework } from './interfaces.js';
import { DifficultyLevel } from './enums.js';

// Реализация домашнего задания с валидацией maxScore
export class Homework implements IHomework {
    constructor(
        public readonly id: string,
        public title: string,
        public description: string,
        public dueDate: Date,
        public difficulty: DifficultyLevel,
        public maxScore: number
    ) {
        if (maxScore <= 0) throw new Error("maxScore must be positive");
    }
}