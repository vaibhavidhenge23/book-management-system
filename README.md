# 📚 BookShelf -Book Management System

A React application to manage your book collection with full CRUD, search, and filtering.

**Live Demo:** [your-deployed-url]  
**GitHub:** [your-repo-url]

---

## Features

- ✅ View all books in a clean card grid
- ✅ Add, Edit, Delete books
- ✅ Search by title or author
- ✅ Filter by genre
- ✅ Loading skeletons & error handling
- ✅ Toast notifications
- ✅ Responsive design

---

## Tech Stack

- React 18 (Hooks, no Redux)
- Custom `useBooks` hook for API state
- MockAPI.io as REST backend
- Plain CSS (no external UI library)

---

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/book-management-system.git
cd book-management-system
```

### 2. Set up MockAPI
1. Go to [mockapi.io](https://mockapi.io) and create a free account
2. Create a new project → Add resource called `books`
3. Add fields: `title` (string), `author` (string), `genre` (string), `year` (number)
4. Copy your endpoint URL (e.g. `https://XXXX.mockapi.io/api/v1/books`)

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env and paste your MockAPI URL
```

### 4. Install & run
```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Add Environment Variable: `REACT_APP_API_URL` = your MockAPI URL
4. Click Deploy ✅

---

## Project Structure

```
src/
├── components/
│   ├── BookList.js     # Grid of book cards
│   ├── BookCard.js     # Individual book card
│   ├── BookForm.js     # Add/Edit form with validation
│   ├── SearchBar.js    # Search + genre filters
│   └── Toast.js        # Notification popup
├── hooks/
│   └── useBooks.js     # All API calls & state
├── App.js              # Root component
└── App.css             # All styles
```
