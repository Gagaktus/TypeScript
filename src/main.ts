import { CourseManager } from './courseManager.js';
import { Course } from './course.js';
import { Student, Teacher } from './user.js';
import { Lesson } from './lesson.js';
import { Homework } from './homework.js';
import { DifficultyLevel } from './enums.js';

const manager = CourseManager.getInstance();

// Создаём пользователей
const student1 = new Student("s1", "Alice", "alice@example.com");
const teacher1 = new Teacher("t1", "Bob", "bob@example.com");
manager.addUser(student1);
manager.addUser(teacher1);

// Создаём курс
const jsCourse = new Course("c1", "TypeScript Basics", "Learn TS", "Programming", teacher1.id);
manager.addCourse(jsCourse);

// Добавляем уроки
const lesson1 = new Lesson("l1", "Intro", "What is TS", 1);
const lesson2 = new Lesson("l2", "Types", "Basic types", 2);
jsCourse.addLesson(lesson1);
jsCourse.addLesson(lesson2);

// Домашнее задание
const homework = new Homework("h1", "Task 1", "Write a function", new Date("2026-06-01"), DifficultyLevel.EASY, 100);
jsCourse.addHomework(homework);

// Записываем студента
manager.enrollStudentToCourse(student1.id, jsCourse.id);

// Студент сдаёт домашку
const submission = manager.submitHomework(student1.id, homework.id, "function add(a,b) { return a+b; }");
console.log("Submission created:", submission.id);

// Учитель проверяет
manager.gradeSubmission(submission.id, teacher1.id, 95, "Good job!");

// Вычисляем средний балл студента по этому курсу
const averages = manager.getStudentAverageScore(student1.id);
console.log(`Average score for ${student1.name} in ${jsCourse.title}: ${averages[jsCourse.title] || 0}`);

// Получаем курсы по категории
const progCourses = manager.getCoursesByCategory("Programming");
console.log("Programming courses:", progCourses.map(c => c.title));