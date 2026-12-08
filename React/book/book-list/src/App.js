import React, { useState } from 'react';

function App() {
  const [books, setBooks] = useState([
    { id: 1, name: 'To Kill a Mockingbird', author: 'Harper Lee', date: '1960-07-11' },
    { id: 2, name: '1984', author: 'George Orwell', date: '1949-06-08' },
    { id: 3, name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', date: '1925-04-10' },
  ]);

  const [bookName, setBookName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [publishDate, setPublishDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  const handleAddBook = (e) => {
    e.preventDefault();

    if (!bookName.trim()) {
      alert('Book name cannot be empty!');
      return;
    }

    const newBook = {
      id: books.length + 1,
      name: bookName.trim(),
      author: authorName.trim(),
      date: publishDate,
    };

    setBooks([...books, newBook]);
    setBookName('');
    setAuthorName('');
    setPublishDate('');
  };

  const handleEditClick = (book) => {
    setEditingId(book.id);
    setEditName(book.name);
  };

  const handleSaveEdit = (id) => {
    if (!editName.trim()) {
      alert('Book name cannot be empty!');
      return;
    }

    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, name: editName.trim() } : book
      )
    );
    setEditingId(null);
    setEditName('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleDeleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Book List Management App</h1>

      <form onSubmit={handleAddBook} style={styles.form}>
        <input
          type="text"
          placeholder="Book Name *"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Author Name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add Book
        </button>
      </form>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search by book name or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {filteredBooks.length === 0 ? (
        <div style={styles.noBooks}>No books found</div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Book Name</th>
              <th style={styles.th}>Author Name</th>
              <th style={styles.th}>Publish Date</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id} style={styles.tr}>
                <td style={styles.td}>{book.id}</td>
                <td style={styles.td}>
                  {editingId === book.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      style={styles.editInput}
                    />
                  ) : (
                    book.name
                  )}
                </td>
                <td style={styles.td}>{book.author || 'N/A'}</td>
                <td style={styles.td}>{book.date || 'N/A'}</td>
                <td style={styles.td}>
                  {editingId === book.id ? (
                    <>
                      <button
                        onClick={() => handleSaveEdit(book.id)}
                        style={styles.saveButton}
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        style={styles.cancelButton}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditClick(book)}
                        style={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBook(book.id)}
                        style={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '850px',
    margin: '40px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    backgroundColor: '#fff',
  },
  header: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '24px',
  },
  form: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '20px',
  },
  input: {
    flex: '1',
    minWidth: '150px',
    padding: '10px',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  searchContainer: {
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    padding: '10px',
    boxSizing: 'border-box',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#f4f4f4',
    padding: '12px',
    borderBottom: '2px solid #ddd',
    textAlign: 'left',
  },
  tr: {
    borderBottom: '1px solid #eee',
  },
  td: {
    padding: '12px',
  },
  editInput: {
    padding: '6px',
    fontSize: '14px',
    width: '90%',
    borderRadius: '4px',
    border: '1px solid #007bff',
  },
  editButton: {
    padding: '6px 12px',
    marginRight: '6px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  saveButton: {
    padding: '6px 12px',
    marginRight: '6px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '6px 12px',
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  deleteButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  noBooks: {
    textAlign: 'center',
    padding: '20px',
    fontSize: '16px',
    color: '#777',
    border: '1px dashed #ccc',
    borderRadius: '4px',
  },
};

export default App;