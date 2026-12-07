
import settings from "../config/settings.js";
import { saveLocal, getLocal } from "./storageManager.js";

export function getBooks() {
    const books = getLocal(settings.storageKey, []);
    return Array.isArray(books) ? books : [];
}

export function addBook(book) {
    const books = getBooks();

    if (!book || !book.title?.trim() || !book.author?.trim()) {
        return { success: false, message: "Title and author are required." };
    }

    if (books.length >= settings.maxBooks) {
        return { success: false, message: "Maximum book limit reached." };
    }

    const title = book.title.trim();
    const author = book.author.trim();

    if (books.some(item =>
        item.title.toLowerCase() === title.toLowerCase() &&
        item.author.toLowerCase() === author.toLowerCase()
    )) {
        return { success: false, message: "This book already exists." };
    }

    const newBook = {
        id: Date.now(),
        title,
        author,
        category: book.category || "Other",
        issued: false
    };

    const success = saveLocal(settings.storageKey, [...books, newBook]);

    return success
        ? { success: true, message: "Book added successfully." }
        : { success: false, message: "Unable to save book." };
}

export function deleteBook(id) {
    const books = getBooks();
    const updatedBooks = books.filter(book => book.id !== id);

    if (books.length === updatedBooks.length) return false;

    return saveLocal(settings.storageKey, updatedBooks);
}

export function toggleIssue(id) {
    const books = getBooks();
    const book = books.find(item => item.id === id);

    if (!book) return false;

    book.issued = !book.issued;
    return saveLocal(settings.storageKey, books);
}
