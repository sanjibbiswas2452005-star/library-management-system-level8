
import { createHeader } from "./components/Header.js";
import settings from "./config/settings.js";
import { getBooks, addBook, deleteBook, toggleIssue } from "./utils/bookManager.js";
import { getBookmarks, toggleBookmark, isBookmarked } from "./utils/bookmarkManager.js";
import { getFilters, saveFilters, resetFilters as clearSavedFilters } from "./utils/filterManager.js";
import { saveFormDraft, getFormDraft, clearFormDraft } from "./utils/storageManager.js";
import "./styles/style.css";

document.querySelector("#app").innerHTML = `
    ${createHeader()}

    <main class="container" id="dashboard">
        <section class="welcome">
            <div>
                <h1>Welcome to ${settings.appName}</h1>
                <p>Manage your library collection with ease.</p>
            </div>
            <button id="addBookBtn" class="primary-btn">+ Add New Book</button>
        </section>

        <section class="stats">
            <article class="stat-card"><span>Total Books</span><h2 id="totalBooks">0</h2></article>
            <article class="stat-card"><span>Available Books</span><h2 id="availableBooks">0</h2></article>
            <article class="stat-card"><span>Issued Books</span><h2 id="issuedBooks">0</h2></article>
            <article class="stat-card"><span>Bookmarked Books</span><h2 id="totalBookmarks">0</h2></article>
        </section>

        <section class="books-section" id="books">
            <div class="section-heading">
                <h2>Library Collection</h2>
                <p>Search and manage your books.</p>
            </div>

            <div class="filters">
                <input type="search" id="searchInput" placeholder="Search books..." aria-label="Search books">
                <select id="categoryFilter" aria-label="Filter by category">
                    <option value="All">All Categories</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Science">Science</option>
                    <option value="Technology">Technology</option>
                    <option value="History">History</option>
                    <option value="Other">Other</option>
                </select>
                <select id="statusFilter" aria-label="Filter by status">
                    <option value="All">All Status</option>
                    <option value="Available">Available</option>
                    <option value="Issued">Issued</option>
                </select>
                <button id="resetFilters" class="secondary-btn">Reset Filters</button>
            </div>

            <div class="book-grid" id="bookGrid"></div>
        </section>

        <section class="books-section" id="bookmarks">
            <div class="section-heading">
                <h2>My Bookmarks</h2>
                <p>Your favourite books.</p>
            </div>
            <div class="book-grid" id="bookmarkGrid"></div>
        </section>

        <section class="add-section" id="add-book">
            <h2>Add a New Book</h2>
            <form id="bookForm">
                <input type="text" id="bookTitle" placeholder="Book title" maxlength="100" required>
                <input type="text" id="bookAuthor" placeholder="Author name" maxlength="80" required>
                <select id="bookCategory">
                    <option value="Fiction">Fiction</option>
                    <option value="Science">Science</option>
                    <option value="Technology">Technology</option>
                    <option value="History">History</option>
                    <option value="Other">Other</option>
                </select>
                <button type="submit" class="primary-btn">Add Book</button>
            </form>
            <p id="formMessage" role="status" aria-live="polite"></p>
        </section>
    </main>

    <footer>
        <p>© ${new Date().getFullYear()} BookNest Library Management System</p>
        <small>Version ${settings.version}</small>
    </footer>
`;

const bookGrid = document.getElementById("bookGrid");
const bookmarkGrid = document.getElementById("bookmarkGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const bookForm = document.getElementById("bookForm");
const formMessage = document.getElementById("formMessage");

let filters = getFilters();

searchInput.value = filters.search;
categoryFilter.value = filters.category;
statusFilter.value = filters.status;

const draft = getFormDraft();

document.getElementById("bookTitle").value =
    typeof draft?.title === "string" ? draft.title : "";

document.getElementById("bookAuthor").value =
    typeof draft?.author === "string" ? draft.author : "";

document.getElementById("bookCategory").value =
    ["Fiction", "Science", "Technology", "History", "Other"].includes(draft?.category)
        ? draft.category
        : "Fiction";

function updateDashboard() {
    const books = getBooks();

    document.getElementById("totalBooks").textContent = books.length;
    document.getElementById("availableBooks").textContent =
        books.filter(book => !book.issued).length;
    document.getElementById("issuedBooks").textContent =
        books.filter(book => book.issued).length;
    document.getElementById("totalBookmarks").textContent =
        getBookmarks().filter(id => books.some(book => book.id === id)).length;
}

function createBookCard(book) {
    const card = document.createElement("article");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `By ${book.author}`;

    const category = document.createElement("span");
    category.className = "book-category";
    category.textContent = book.category;

    const status = document.createElement("p");
    status.textContent = book.issued ? "Issued" : "Available";

    const actions = document.createElement("div");
    actions.className = "book-actions";

    const issueButton = document.createElement("button");
    issueButton.className = "issue-btn";
    issueButton.textContent = book.issued ? "Return Book" : "Issue Book";

    issueButton.addEventListener("click", () => {
        if (toggleIssue(book.id)) renderBooks();
    });

    const bookmarkButton = document.createElement("button");
    bookmarkButton.className = "bookmark-btn";
    bookmarkButton.textContent = isBookmarked(book.id)
        ? "★ Bookmarked"
        : "☆ Bookmark";

    bookmarkButton.addEventListener("click", () => {
        if (toggleBookmark(book.id)) renderBooks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        if (deleteBook(book.id)) renderBooks();
    });

    actions.append(issueButton, bookmarkButton, deleteButton);
    card.append(title, author, category, status, actions);

    return card;
}

function renderBooks() {
    const books = getBooks();

    const filteredBooks = books.filter(book => {
        const search = filters.search.toLowerCase();

        const matchesSearch =
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        const matchesCategory =
            filters.category === "All" || book.category === filters.category;

        const matchesStatus =
            filters.status === "All" ||
            (filters.status === "Available" && !book.issued) ||
            (filters.status === "Issued" && book.issued);

        return matchesSearch && matchesCategory && matchesStatus;
    });

    bookGrid.replaceChildren();

    if (filteredBooks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = books.length === 0
            ? "No books available. Add your first book!"
            : "No matching books found.";
        bookGrid.appendChild(message);
    } else {
        filteredBooks.forEach(book => bookGrid.appendChild(createBookCard(book)));
    }

    bookmarkGrid.replaceChildren();

    const bookmarkedBooks = books.filter(book => isBookmarked(book.id));

    if (bookmarkedBooks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No bookmarked books yet.";
        bookmarkGrid.appendChild(message);
    } else {
        bookmarkedBooks.forEach(book => {
            bookmarkGrid.appendChild(createBookCard(book));
        });
    }

    updateDashboard();
}

function updateFilters() {
    filters = {
        search: searchInput.value.trim(),
        category: categoryFilter.value,
        status: statusFilter.value
    };

    saveFilters(filters);
    renderBooks();
}

searchInput.addEventListener("input", updateFilters);
categoryFilter.addEventListener("change", updateFilters);
statusFilter.addEventListener("change", updateFilters);

document.getElementById("resetFilters").addEventListener("click", () => {
    clearSavedFilters();
    filters = getFilters();

    searchInput.value = filters.search;
    categoryFilter.value = filters.category;
    statusFilter.value = filters.status;

    renderBooks();
});

bookForm.addEventListener("input", () => {
    saveFormDraft({
        title: document.getElementById("bookTitle").value,
        author: document.getElementById("bookAuthor").value,
        category: document.getElementById("bookCategory").value
    });
});

bookForm.addEventListener("submit", event => {
    event.preventDefault();

    const result = addBook({
        title: document.getElementById("bookTitle").value,
        author: document.getElementById("bookAuthor").value,
        category: document.getElementById("bookCategory").value
    });

    formMessage.textContent = result.message;
    formMessage.style.color = result.success ? "green" : "red";

    if (result.success) {
        bookForm.reset();
        clearFormDraft();
        renderBooks();
    }
});

document.getElementById("addBookBtn").addEventListener("click", () => {
    document.getElementById("add-book").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("menuToggle").addEventListener("click", () => {
    const navigation = document.getElementById("navigation");
    const button = document.getElementById("menuToggle");
    const isOpen = navigation.classList.toggle("open");

    button.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navigation").classList.remove("open");
        document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    });
});

renderBooks();
