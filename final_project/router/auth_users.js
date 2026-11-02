const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();
const SECRET = "access"; // <-- Add this line at the top

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
  // Filter the users array for any user with the same username
    let userswithsamename = users.filter((user) => {
        return user.username === username;
    });
    // Return true if any user with the same username is found, otherwise false
    if (userswithsamename.length > 0) {
        return true;
    } else {
        return false;
    }
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
  // Filter the users array for any user with the same username and password
    let validusers = users.filter((user) => {
        return (user.username === username && user.password === password);
    });
    // Return true if any valid user is found, otherwise false
    if (validusers.length > 0) {
        return true;
    } else {
        return false;
    }
}

//Display all users
regd_users.get("/users", (req, res) => {
  res.json(users);
});

//only registered users can login
//url: /customer/login
//url: was changed to /customer/login from /customer/customer/login to match the route in index.js
regd_users.post("/login", (req,res) => {
  const { username, password } = req.body;
  // Check if username and password are provided
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  // Check if the user is registered
  if (authenticatedUser(username, password)) {
    // Generate a JWT token
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    return res.json({ message: "Login successful", token });
  } else {
    return res.status(401).json({ message: "Invalid username or password" });
  }
});

// Old add book review route (commented out)
// Add a book review
// regd_users.put("/auth/review/:isbn", (req, res) => {
//   const isbn = req.params.isbn;
//   const { review } = req.body;
//   const username = req.user.username; // Assuming the username is stored in the JWT payload
//   const book = books[isbn];

//   // console.log('Book object:', book);

//   if (book) {
//     // console.log('Type of reviews:', typeof book.reviews);
//     if (Array.isArray(book.reviews)) {
//       // console.log('Adding review:', { username, review });
//       book.reviews.push({ username, review });
//       res.json({ message: "Review added successfully" });
//     } else {
//       // console.log('reviews is not an array, current value:', book.reviews);
//       return res.status(500).json({ message: "Reviews property is not an array" });
//     }
//   } else {
//     // // console.log('Book not found for ISBN:', isbn);
//     res.status(404).json({ message: "Book not found" });
//   }
// });

//Modify or Add a book review for only one user review per ISBN
regd_users.put("/auth/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const username = req.user?.username;
  const book = books[isbn];

  // check if the username is present in the request (from JWT payload) and if the book exists
  if (!username) {
    return res.status(401).json({ message: "Authenticated username missing" });
  }
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  if (typeof review !== "string" || !review.trim()) {
    return res.status(400).json({ message: "A non-empty review is required" });
  }

  // Ensure the data has the expected shape.
  if (!Array.isArray(book.reviews)) {
    book.reviews = [];
  }

  const existingReview = book.reviews.find(r => r.username === username);

  if (existingReview) {
    // console.log("Previous review:", existingReview.review);
    // console.log("New review:", review);

    existingReview.review = review;
    return res.json({ message: "Review updated successfully", review: existingReview.review });
  }

  // console.log("No previous review found for user:", username);
  // console.log("New review:", review);

  book.reviews.push({ username, review });
  return res.status(201).json({ message: "Review added successfully", review: { username, review } });
});

//Delete a book review for only one user review per ISBN
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const username = req.user?.username;
  const book = books[isbn];

  if (!username) {
    return res.status(401).json({ message: "Authenticated username missing" });
  }
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  const reviewIndex = book.reviews.findIndex(r => r.username === username);

  if (reviewIndex === -1) {
    return res.status(404).json({ message: "Review not found" });
  }

  book.reviews.splice(reviewIndex, 1);
  return res.json({ message: "Review deleted successfully" });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
