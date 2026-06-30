# 📚 My Book Notes App

A beautiful, professional web application to track your reading journey and manage your book collection with detailed notes and ratings.

## ✨ Features

### 📖 Book Management
- **Add Books** - Record new books with comprehensive details
- **Edit Books** - Update book information anytime
- **Delete Books** - Remove books from your collection
- **View Books** - See all books in an organized grid layout

### 🎯 Book Details
- **Title & Author** - Book information
- **ISBN** - For automatic book cover fetching
- **Rating** - Rate books from 1-5 stars
- **Genre/Category** - Organize books by genre (supports multiple tags)
- **Personal Notes** - Add your thoughts, quotes, and summaries
- **Reading Status** - Track if book is:
  - ✅ Completed
  - 📖 Currently Reading
  - 📚 Want to Read
  - ⏸️ On Hold

### 📅 Date Tracking
- **Start Date** - When you began reading
- **Completed Date** - When you finished (optional)
- **"Still Reading" Indicator** - Shows if book is not yet completed

### 🎨 Beautiful UI
- Modern, professional design
- Dark gradient background
- Color-coded status badges
- Genre badges with hover effects
- Responsive design (works on desktop, tablet, mobile)
- Smooth animations and transitions
- Professional shadows and gradients

## 🛠️ Tech Stack

- **Frontend**: HTML5, EJS (Embedded JavaScript)
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Styling**: Custom CSS with gradients and animations
- **Package Manager**: npm

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

Required packages:
- express
- body-parser
- ejs
- pg
- nodemon (dev dependency)

### 2. Database Setup

Create a PostgreSQL database:
```sql
CREATE DATABASE bookweb;
```

Create the books table:
```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255),
  rating DECIMAL(2,1),
  notes TEXT,
  isbn VARCHAR(20),
  genre VARCHAR(255),
  status VARCHAR(50),
  start_date DATE,
  completed_date DATE
);
```

### 3. Configure Database Connection

Update the database credentials in `index.js`:
```javascript
const db = new pg.Client({
  user: "your_postgres_username",
  host: "localhost",
  database: "bookweb",
  password: "your_postgres_password",
  port: 5432,
});
```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
nodemon index.js
```

**Production mode:**
```bash
node index.js
```

The app will run on `http://localhost:3000`

## 📱 Usage

### Adding a Book
1. Click "➕ Add New Book" button
2. Fill in book details:
   - **Title** (required)
   - **Author**
   - **ISBN** (for book cover)
   - **Rating** (1-5 stars)
   - **Start Date** (when you started reading)
   - **Completed Date** (optional - leave empty if still reading)
   - **Genre/Category** (e.g., "Fiction, Mystery")
   - **Reading Status** (Completed, Currently Reading, Want to Read, On Hold)
   - **Your Notes** (thoughts, quotes, summary)
3. Click "✨ Add Book to Collection"

### Editing a Book
1. Click the "✏️ Edit" button on any book card
2. Modify the details you want to change
3. Click "💾 Save Changes"

### Deleting a Book
1. Click the "🗑️ Delete" button on any book card
2. Confirm deletion in the popup

### Viewing Books
- All books are displayed in a responsive grid
- Each book card shows:
  - Book cover image (from OpenLibrary)
  - Title with color gradient
  - Author and rating
  - Genre badges
  - Reading status with color coding
  - Start & completion dates
  - Your notes
  - Edit & Delete buttons

## 🎨 Color Scheme

- **Primary Blue** (#2563eb) - Main actions and accents
- **Purple** (#7c3aed) - Secondary elements
- **Cyan** (#06b6d4) - Tertiary accents
- **Green** (#059669) - Submit buttons and completed status
- **Red** (#dc2626) - Delete buttons
- **Dark** (#0f172a) - Background

## 📁 Project Structure

```
book_notes_app/
├── index.js                 # Backend server & routes
├── package.json             # Dependencies
├── public/
│   └── css/
│       └── style.css       # All styling
└── views/
    ├── index.ejs           # Home page (book list)
    ├── add.ejs             # Add book form
    └── edit.ejs            # Edit book form
```

## 🔄 API Routes

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/` | Display all books |
| GET | `/add` | Show add book form |
| POST | `/add` | Create new book |
| GET | `/edit/:id` | Show edit form for book |
| POST | `/edit/:id` | Update book details |
| POST | `/delete/:id` | Delete a book |

## 📝 Environment Variables

Create a `.env` file (optional) for production:
```env
DB_USER=your_username
DB_HOST=localhost
DB_NAME=bookweb
DB_PASSWORD=your_password
DB_PORT=5432
PORT=3000
```

## 🎯 Future Enhancements

- [ ] Search and filter books
- [ ] Book statistics and charts
- [ ] Reading progress tracking
- [ ] Export books to CSV/JSON
- [ ] Dark/Light mode toggle
- [ ] User authentication
- [ ] Multi-user support
- [ ] Book recommendations
- [ ] Reading goals/challenges
- [ ] Social sharing features

## 🐛 Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### Database connection error
- Ensure PostgreSQL is running
- Check database credentials in `index.js`
- Verify database and table exist

### Book cover not loading
- Invalid ISBN provided
- Check internet connection
- OpenLibrary API is temporarily unavailable

### Date field errors
- Ensure date format is YYYY-MM-DD
- Optional fields can be left empty

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions, please check the troubleshooting section or review the code comments.

---

**Happy Reading!** 📚✨

Created with ❤️ for book lovers
