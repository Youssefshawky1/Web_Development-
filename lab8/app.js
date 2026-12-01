const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "Youssef ahmed" },
  { id: 2, title: "1988", author: "youssef shawky" },
  { id: 3, title: "1992", author: "youssef shawky" },
];
let nextId = 4;

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
});

app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "title and author are required" });
  }

  const newBook = { id: nextId++, title, author };
  books.push(newBook);

  res.status(201).json(newBook);
});
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Book not found" });

  const deleted = books.splice(index, 1);
  res.json({ message: "Book deleted", book: deleted });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});