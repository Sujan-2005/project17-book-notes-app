import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Database connection
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "bookweb",
  password: "sujan",
  port: 6000,
});

db.connect();

// HOME PAGE - READ books
app.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM books ORDER BY date_read DESC");
  res.render("index.ejs", { books: result.rows });
});

// ADD BOOK PAGE
app.get("/add", (req, res) => {
  res.render("add.ejs");
});

// ADD BOOK - CREATE
app.post("/add", async (req, res) => {
  const { title, author, rating, notes, isbn, genre, status, start_date, completed_date } = req.body;

  await db.query(
    "INSERT INTO books (title, author, rating, notes, isbn, genre, status, start_date, completed_date) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",
    [title, author, rating, notes, isbn, genre, status, start_date || null, completed_date || null]
  );

  res.redirect("/");
});

// EDIT BOOK PAGE
app.get("/edit/:id", async (req, res) => {
  const result = await db.query("SELECT * FROM books WHERE id = $1", [req.params.id]);
  if (result.rows.length === 0) {
    return res.status(404).send("Book not found");
  }
  res.render("edit.ejs", { book: result.rows[0] });
});

// EDIT BOOK - UPDATE
app.post("/edit/:id", async (req, res) => {
  const { title, author, rating, notes, isbn, genre, status, start_date, completed_date } = req.body;

  await db.query(
    "UPDATE books SET title=$1, author=$2, rating=$3, notes=$4, isbn=$5, genre=$6, status=$7, start_date=$8, completed_date=$9 WHERE id=$10",
    [title, author, rating, notes, isbn, genre, status, start_date || null, completed_date || null, req.params.id]
  );

  res.redirect("/");
});

// DELETE BOOK
app.post("/delete/:id", async (req, res) => {
  await db.query("DELETE FROM books WHERE id=$1", [req.params.id]);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
