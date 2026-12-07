
export function createHeader() {
    return `
        <header class="header">
            <div class="logo">
                <span>📚</span>
                <h2>BookNest</h2>
            </div>

            <button
                class="menu-toggle"
                id="menuToggle"
                aria-label="Toggle navigation"
                aria-expanded="false"
            >
                ☰
            </button>

            <nav class="navigation" id="navigation">
                <a href="#dashboard">Dashboard</a>
                <a href="#books">Books</a>
                <a href="#bookmarks">Bookmarks</a>
                <a href="#add-book">Add Book</a>
            </nav>
        </header>
    `;
}
