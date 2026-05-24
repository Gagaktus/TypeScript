// Роли пользователей
export enum UserRole {
    STUDENT = "Student",
    TEACHER = "Teacher",
    ADMIN = "Admin"
}

// Уровни сложности домашних заданий
export enum DifficultyLevel {
    EASY = "Easy",
    MEDIUM = "Medium",
    HARD = "Hard"
}

// Статусы проверки домашних заданий
export enum SubmissionStatus {
    PENDING = "Pending",   // ожидает проверки
    GRADED = "Graded",     // проверено
    REJECTED = "Rejected"  // отклонено (на доработку)
}