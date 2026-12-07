
const settings = {
    appName: import.meta.env.VITE_APP_NAME || "Library Management System",
    version: import.meta.env.VITE_APP_VERSION || "1.0.0",
    storageKey: import.meta.env.VITE_STORAGE_KEY || "library_books_level8",
    bookmarkKey: import.meta.env.VITE_BOOKMARK_KEY || "library_bookmarks",
    filterKey: import.meta.env.VITE_FILTER_KEY || "library_filters",
    maxBooks: Number(import.meta.env.VITE_MAX_BOOKS) || 100
};

export default settings;
