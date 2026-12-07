
import settings from "../config/settings.js";
import { getLocal, saveLocal } from "./storageManager.js";

export function getBookmarks() {
    const bookmarks = getLocal(settings.bookmarkKey, []);
    return Array.isArray(bookmarks) ? bookmarks : [];
}

export function isBookmarked(bookId) {
    return getBookmarks().includes(bookId);
}

export function toggleBookmark(bookId) {
    const bookmarks = getBookmarks();

    const updatedBookmarks = bookmarks.includes(bookId)
        ? bookmarks.filter(id => id !== bookId)
        : [...bookmarks, bookId];

    return saveLocal(settings.bookmarkKey, updatedBookmarks);
}
