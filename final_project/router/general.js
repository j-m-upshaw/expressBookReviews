const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

// Register a new user
public_users.post("/register", (req,res) => {
  const {username, password} = req.body;
  // Checks if username and password are provided
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  // Checks if the user already exists
  if (isValid(username)) {
    return res.status(400).json({ message: "Username already exists" });
  }
  users.push({ username, password });
  res.status(201).json({ message: "User registered successfully" });
});

// Get the book list available in the shop(old version)
// public_users.get('/',function (req, res) {
//   res.send(JSON.stringify(books, null, 4));
// });

// Get the book list available in the shop (new version with error handling using try-catch/Async-await)
// public_users.get("/", async (req, res) => {
//   try {
//     res.json(books);
//   } catch (error) {
//     console.error("Failed to get books:", error);
//     res.status(500).json({ error: "Unable to retrieve books" });
//   }
// });

public_users.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:5000/");

    // Axios puts the response body in response.data
    res.json(response.data);
  } catch (error) {
    console.error("Failed to retrieve books:", error.message);

    res.status(502).json({
      error: "Unable to retrieve books from the books service"
    });
  }
});

// Get book details based on ISBN
// public_users.get('/isbn/:isbn',function (req, res) {
//     const isbn = req.params.isbn;
//     const book = books[isbn];
//     if (book) {
//         res.send(JSON.stringify(book, null, 4));
//     } else {
//         res.status(404).json({ message: "Book not found"});
//     }
//  });

// Get book details based on ISBN (new version with error handling using try-catch/Async-await)
public_users.get('/isbn/:isbn', async (req, res) => {
  try {
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    console.error("Failed to get book by ISBN:", error);
    res.status(500).json({ error: "Unable to retrieve book" });
  }
});

// Get book details based on author
// public_users.get('/author/:author',function (req, res) {
//   const author = req.params.author;
//   const authoredBooks = Object.values(books).filter(book => book.author.toLowerCase() === author.toLowerCase());
//   if (authoredBooks.length > 0) {
//     res.send(JSON.stringify(authoredBooks, null, 4));
//   } else {
//     res.status(404).json({ message: "Books by this author not found" });
//   }
// });

// Get book details based on author (new version with error handling using try-catch/Async-await)
public_users.get('/author/:author', async (req, res) => {
  try {
    const author = req.params.author;
    const authoredBooks = Object.values(books).filter(book => book.author.toLowerCase() === author.toLowerCase());
    if (authoredBooks.length > 0) {
      res.json(authoredBooks);
    } else {
      res.status(404).json({ message: "Books by this author not found" });
    }
  } catch (error) {
    console.error("Failed to get books by author:", error);
    res.status(500).json({ error: "Unable to retrieve books" });
  }
});

// Get all books based on title
// public_users.get('/title/:title',function (req, res) {
//   const title = req.params.title;
//   const titledBooks = Object.values(books).filter(book => book.title.toLowerCase() === title.toLowerCase());
//   if (titledBooks.length > 0) {
//     // res.sendStatus(200).json(JSON.stringify(titledBooks, null, 4)); Was only giving OK as a response, not the actual data. Changed to res.status(200).json(titledBooks) to send the data back with a 200 status code.
//     res.status(200).json(titledBooks);
//   } else {
//     res.status(404).json({ message: "Books with this title not found" });
//   }
// });

// Get all books based on title (new version with error handling using try-catch/Async-await)
public_users.get('/title/:title', async (req, res) => {
  try {
    const title = req.params.title;
    const titledBooks = Object.values(books).filter(book => book.title.toLowerCase() === title.toLowerCase());
    if (titledBooks.length > 0) {
      res.json(titledBooks);
    } else {
      res.status(404).json({ message: "Books with this title not found" });
    }
  } catch (error) {
    console.error("Failed to get books by title:", error);
    res.status(500).json({ error: "Unable to retrieve books" });
  }
});

//  Get book reviews
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.status(200).json(book.reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
