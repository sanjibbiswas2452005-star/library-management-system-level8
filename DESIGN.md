
# BookNest – Design Notes

## 1. Project Overview

BookNest is a responsive Library Management System designed to manage books, bookmarks and library activities.

## 2. Application Architecture

The project uses separate modules for:

- Components: Reusable interface elements.
- Config: Application settings and environment variables.
- Utils: Book management, storage, bookmarks and filters.
- Tests: Automated unit tests.
- Styles: Responsive CSS styling.

## 3. Data Persistence

### LocalStorage
Used to preserve:
- Library books
- Bookmarks
- Search and filter preferences

### SessionStorage
Used to preserve unfinished book form inputs during the current browser session.

## 4. Validation and Error Handling

- Book titles and author names are required.
- Duplicate books are rejected.
- Maximum book capacity is configurable.
- Storage operations handle errors safely.
- Invalid stored JSON returns fallback values.

## 5. Responsive Design

The interface uses CSS Grid, Flexbox and responsive media queries to support desktop, tablet and mobile screens.

## 6. Testing

Vitest is used to test storage operations and book management functions.

GitHub Actions automatically runs tests and builds the project on pushes and pull requests.
