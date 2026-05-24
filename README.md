# Система управления курсами онлайн-школы

Объектно-ориентированная система на TypeScript, моделирующая работу онлайн-школы.

## Особенности
- Полная поддержка ООП: инкапсуляция, наследование, полиморфизм, абстракция, композиция.
- Реализованы интерфейсы (`IUser`, `ICourse`, `ILesson`, `IHomework`, `ISubmission`).
- Использованы перечисления (`enum`): роли, уровни сложности, статусы.
- Generic-метод `findById` и Singleton `CourseManager`.
- Валидация входных данных и контроль доступа (только учитель может проверять).
- Модульная структура (9 файлов).

## Запуск

1. Установите зависимости (требуется Node.js):
```bash
npm init -y
npm install typescript ts-node @types/node

2. Скомпилируйте и запустите:
npx tsc --outDir dist
node dist/main.js

Или напрямую через ts-node:
npx ts-node src/main.ts

Пример вывода:
Submission created: sub_1712345678901
Average score for Alice in TypeScript Basics: 95
Programming courses: [ 'TypeScript Basics' ]

Принципы SOLID
S: Каждый класс отвечает за одну сущность.

O: Классы открыты для расширения (например, наследование User).

L: Замена базового класса User на наследников не нарушает работу.

I: Интерфейсы небольшие и целенаправленные.

D: CourseManager зависит от абстракций (ICourse, IUser).