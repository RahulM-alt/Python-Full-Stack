import React, { useState } from 'react';

function App() {
  // Initial sample student list
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Smith', rollNumber: '101', studentClass: '10A' },
    { id: 2, name: 'Bob Jones', rollNumber: '102', studentClass: '10B' },
    { id: 3, name: 'Charlie Brown', rollNumber: '103', studentClass: '11A' }
  ]);

  // Form input states
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [studentClass, setStudentClass] = useState('');

  // Search filter state
  const [searchTerm, setSearchTerm] = useState('');

  // Inline Editing states
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editRollNumber, setEditRollNumber] = useState('');
  const [editClass, setEditClass] = useState('');

  // Handler: Add New Student
  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedRoll = rollNumber.trim();
    const trimmedClass = studentClass.trim();

    // 1. Validate that all fields are non-empty
    if (!trimmedName || !trimmedRoll || !trimmedClass) {
      alert('All fields (Student Name, Roll Number, Class) are required!');
      return;
    }

    // 2. Validate that roll number is unique
    const isDuplicateRoll = students.some(
      (student) => student.rollNumber.toLowerCase() === trimmedRoll.toLowerCase()
    );

    if (isDuplicateRoll) {
      alert(`Roll number "${trimmedRoll}" already exists! Please use a unique Roll Number.`);
      return;
    }

    // 3. Generate student ID by incrementing total length of list
    const newStudent = {
      id: students.length + 1,
      name: trimmedName,
      rollNumber: trimmedRoll,
      studentClass: trimmedClass
    };

    setStudents([...students, newStudent]);

    // 4. Clear form
    setName('');
    setRollNumber('');
    setStudentClass('');
  };

  // Handler: Start Inline Editing
  const handleEditClick = (student) => {
    setEditingId(student.id);
    setEditName(student.name);
    setEditRollNumber(student.rollNumber);
    setEditClass(student.studentClass);
  };

  // Handler: Save Edit
  const handleSaveEdit = (id) => {
    const trimmedName = editName.trim();
    const trimmedRoll = editRollNumber.trim();
    const trimmedClass = editClass.trim();

    // 1. Validate non-empty fields
    if (!trimmedName || !trimmedRoll || !trimmedClass) {
      alert('All fields are required!');
      return;
    }

    // 2. Validate unique roll number (excluding current editing student)
    const isDuplicateRoll = students.some(
      (student) =>
        student.id !== id &&
        student.rollNumber.toLowerCase() === trimmedRoll.toLowerCase()
    );

    if (isDuplicateRoll) {
      alert(`Roll number "${trimmedRoll}" is already assigned to another student!`);
      return;
    }

    setStudents(
      students.map((student) =>
        student.id === id
          ? {
              ...student,
              name: trimmedName,
              rollNumber: trimmedRoll,
              studentClass: trimmedClass
            }
          : student
      )
    );

    setEditingId(null);
  };

  // Handler: Cancel Edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditRollNumber('');
    setEditClass('');
  };

  // Handler: Delete Student
  const handleDeleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Real-time Search Filtering (case-insensitive by Student Name)
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Student List Management App</h1>

      {/* --- ADD STUDENT FORM --- */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Student Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Roll Number (Unique) *"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Class (e.g. 10A) *"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add Student
        </button>
      </form>

      {/* --- SEARCH INPUT --- */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* --- STUDENT DISPLAY TABLE --- */}
      {filteredStudents.length === 0 ? (
        <div style={styles.noStudents}>No students found</div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Student Name</th>
              <th style={styles.th}>Roll Number</th>
              <th style={styles.th}>Class</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} style={styles.tr}>
                <td style={styles.td}>{student.id}</td>

                {/* Inline Editing vs Normal Display */}
                {editingId === student.id ? (
                  <>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        style={styles.editInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={editRollNumber}
                        onChange={(e) => setEditRollNumber(e.target.value)}
                        style={styles.editInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        value={editClass}
                        onChange={(e) => setEditClass(e.target.value)}
                        style={styles.editInput}
                      />
                    </td>
                    <td style={styles.td}>
                      <button
                        onClick={() => handleSaveEdit(student.id)}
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
                    </td>
                  </>
                ) : (
                  <>
                    <td style={styles.td}>{student.name}</td>
                    <td style={styles.td}>{student.rollNumber}</td>
                    <td style={styles.td}>{student.studentClass}</td>
                    <td style={styles.td}>
                      <button
                        onClick={() => handleEditClick(student)}
                        style={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        style={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// Inline CSS Styles
const styles = {
  container: {
    maxWidth: '850px',
    margin: '40px auto',
    padding: '24px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
  },
  header: {
    textAlign: 'center',
    color: '#2c3e50',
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
    minWidth: '160px',
    padding: '10px 12px',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #cccccc',
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: '#ffffff',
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
    padding: '10px 12px',
    boxSizing: 'border-box',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #cccccc',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#f8f9fa',
    padding: '12px',
    borderBottom: '2px solid #dee2e6',
    textAlign: 'left',
    color: '#495057',
  },
  tr: {
    borderBottom: '1px solid #e9ecef',
  },
  td: {
    padding: '12px',
    color: '#212529',
  },
  editInput: {
    padding: '6px 8px',
    fontSize: '14px',
    width: '90%',
    borderRadius: '4px',
    border: '1px solid #007bff',
  },
  editButton: {
    padding: '6px 12px',
    marginRight: '6px',
    backgroundColor: '#007bff',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  saveButton: {
    padding: '6px 12px',
    marginRight: '6px',
    backgroundColor: '#28a745',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '6px 12px',
    backgroundColor: '#6c757d',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  deleteButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  noStudents: {
    textAlign: 'center',
    padding: '24px',
    fontSize: '16px',
    color: '#6c757d',
    border: '1px dashed #dee2e6',
    borderRadius: '4px',
  },
};

export default App;