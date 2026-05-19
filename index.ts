abstract class Publisher {
    private title: string;
    private author: string;
    private pubYear: number;
    private copies: number;

    constructor(title: string, author: string, pubYear: number, copies: number) {
        this.title = title;
        this.author = author;
        this.pubYear = pubYear;
        this.copies = copies;
    }

    getTitle(): string { return this.title; }
    setTitle(title: string): void { this.title = title; }

    getAuthor(): string { return this.author; }
    setAuthor(author: string): void { this.author = author; }

    getPubYear(): number { return this.pubYear; }
    setPubYear(year: number): void { this.pubYear = year; }

    getCopies(): number { return this.copies; }
    setCopies(copies: number): void { this.copies = copies; }

    abstract delivery(): boolean;
    abstract receive(): void;
}

interface Reception {
    delivery(): boolean;
    receive(): void;
}

class Book extends Publisher implements Reception {
    private pages: number;

    constructor(title: string, author: string, pubYear: number, copies: number, pages: number) {
        super(title, author, pubYear, copies);
        this.pages = pages;
    }

    getPages(): number { return this.pages; }
    setPages(pages: number): void { this.pages = pages; }

    delivery(): boolean {
        if (this.getCopies() > 0) {
            this.setCopies(this.getCopies() - 1);
            return true;
        }
        return false;
    }

    receive(): void {
        this.setCopies(this.getCopies() + 1);
    }
}

class Magazine extends Publisher implements Reception {
    private issue: number;

    constructor(title: string, author: string, pubYear: number, copies: number, issue: number) {
        super(title, author, pubYear, copies);
        this.issue = issue;
    }

    getIssue(): number { return this.issue; }
    setIssue(issue: number): void { this.issue = issue; }

    delivery(): boolean {
        if (this.getCopies() > 0) {
            this.setCopies(this.getCopies() - 1);
            return true;
        }
        return false;
    }

    receive(): void {
        this.setCopies(this.getCopies() + 1);
    }
}

class Reader {
    private firstName: string;
    private lastName: string;
    private items: Publisher[] = [];
    private static readonly MAX_ITEMS = 3;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getFirstName(): string { return this.firstName; }
    setFirstName(name: string): void { this.firstName = name; }

    getLastName(): string { return this.lastName; }
    setLastName(name: string): void { this.lastName = name; }

    getItems(): Publisher[] { return this.items; }

    borrow(publication: Publisher): boolean {
        if (this.items.length >= Reader.MAX_ITEMS) {
            console.log(`Читатель ${this.firstName} ${this.lastName} уже имеет максимальное количество изданий (${Reader.MAX_ITEMS})`);
            return false;
        }
        if (publication.delivery()) {
            this.items.push(publication);
            console.log(`Выдано: "${publication.getTitle()}" - осталось экземпляров: ${publication.getCopies()}`);
            return true;
        } else {
            console.log(`Нельзя выдать "${publication.getTitle()}" - нет экземпляров`);
            return false;
        }
    }

    returnItem(publication: Publisher): boolean {
        const index = this.items.indexOf(publication);
        if (index !== -1) {
            this.items.splice(index, 1);
            publication.receive();
            console.log(`Принято: "${publication.getTitle()}" - теперь экземпляров: ${publication.getCopies()}`);
            return true;
        } else {
            console.log(`У читателя нет издания "${publication.getTitle()}"`);
            return false;
        }
    }

    displayInfo(): void {
        console.log(`Читатель: ${this.firstName} ${this.lastName}`);
        console.log(`Издания на руках (${this.items.length}):`);
        this.items.forEach(item => console.log(`  - ${item.getTitle()}`));
    }
}

class Library {
    private publications: Publisher[] = [];

    addPublication(pub: Publisher): void {
        this.publications.push(pub);
        console.log(`Добавлено издание: "${pub.getTitle()}"`);
    }

    removePublication(pub: Publisher): boolean {
        const index = this.publications.indexOf(pub);
        if (index !== -1) {
            this.publications.splice(index, 1);
            console.log(`Удалено издание: "${pub.getTitle()}"`);
            return true;
        }
        console.log(`Издание "${pub.getTitle()}" не найдено в библиотеке`);
        return false;
    }

    displayPublications(): void {
        console.log("\n=== Список изданий в библиотеке ===");
        this.publications.forEach(pub => {
            console.log(`- ${pub.getTitle()}, автор: ${pub.getAuthor()}, ${pub.getPubYear()} г., экземпляров: ${pub.getCopies()}`);
            if (pub instanceof Book) {
                console.log(`  страниц: ${pub.getPages()}`);
            } else if (pub instanceof Magazine) {
                console.log(`  номер: ${pub.getIssue()}`);
            }
        });
    }
}

console.log("=== Создание объектов ===");

const book1 = new Book("Война и мир", "Лев Толстой", 1869, 3, 1225);
const book2 = new Book("Преступление и наказание", "Фёдор Достоевский", 1866, 0, 600);
const magazine1 = new Magazine("Наука и жизнь", "Редакция", 2023, 5, 12);

const reader = new Reader("Иван", "Петров");

const library = new Library();
library.addPublication(book1);
library.addPublication(book2);
library.addPublication(magazine1);

library.displayPublications();

console.log("\n=== Процесс выдачи и возврата ===");

reader.borrow(book2);
reader.borrow(book1);
reader.borrow(magazine1);
reader.borrow(book1);
reader.displayInfo();

const extraBook = new Book("Дополнительная книга", "Автор", 2024, 1, 100);
reader.borrow(extraBook);

reader.returnItem(magazine1);
reader.returnItem(book1);

reader.displayInfo();

library.displayPublications();

library.removePublication(book2);
library.displayPublications();