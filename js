import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// ✅ Library Management Component
function LibraryApp() {
  const [books, setBooks] = useState([
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
    { title: "1984", author: "George Orwell" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  // ✅ Filter books based on search input
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Add a new book
  const handleAddBook = (e) => {
    e.preventDefault();
    if (newTitle.trim() === "" || newAuthor.trim() === "") return;
    setBooks([...books, { title: newTitle, author: newAuthor }]);
    setNewTitle("");
    setNewAuthor("");
  };

  // ✅ Remove a book
  const handleRemoveBook = (index) => {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  };

  return (
    <div className="container">
      <h1>📚 Library Management</h1>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-box"
      />

      {/* ➕ Add New Book Form */}
      <form className="add-form" onSubmit={handleAddBook}>
        <input
          type="text"
          placeholder="Book Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
        />
        <button type="submit">Add Book</button>
      </form>

      {/* 📖 Book List */}
      <ul className="book-list">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book, index) => (
            <li key={index} className="book-item">
              <div>
                <strong>{book.title}</strong> <br />
                <em>{book.author}</em>
              </div>
              <button onClick={() => handleRemoveBook(index)}>Remove</button>
            </li>
          ))
        ) : (
          <p className="no-results">No books found</p>
        )}
      </ul>
    </div>
  );
}

// ✅ Render App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<LibraryApp />);
