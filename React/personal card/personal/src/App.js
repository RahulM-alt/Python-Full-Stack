import React, { useState } from 'react';
import './App.css';

function App() {
  // Personal Information
  const name = "rahul";
  const age = 21;
  const isStudent = true;

  // Favorite Hobbies Array
  const favoriteHobbies = ["bike ride", "travel", "Coding"];

  // State for interactivity
  const [message, setMessage] = useState("Click the button to see my enthusiasm!");
  const [headingBgColor, setHeadingBgColor] = useState("transparent");

  // Generate list items using a standard 'for' loop
  const renderHobbiesForLoop = () => {
    const items = [];
    for (let i = 0; i < favoriteHobbies.length; i++) {
      items.push(<li key={`for-${i}`}>{favoriteHobbies[i]}</li>);
    }
    return items;
  };

  // Event handler for button click
  const handleShowEnthusiasm = () => {
    setMessage("Hello from React! I love my hobbies!");
    const headingColor = "lightblue";
    setHeadingBgColor(headingColor);
  };

  return (
    <div className="container mt-4">
      {/* Dynamic Background Color Heading */}
      <h1 
        className="text-center p-3 rounded" 
        style={{ backgroundColor: headingBgColor, transition: 'background-color 0.3s' }}
      >
        Personal Profile & Hobbies
      </h1>

      {/* Personal Information Bootstrap Card */}
      <div className="card mx-auto my-4 shadow-sm" style={{ maxWidth: '400px' }}>
        <div className="card-body">
          <h5 className="card-title text-primary">Personal Details</h5>
          <p className="card-text mb-1"><strong>Name:</strong> {name}</p>
          <p className="card-text mb-1"><strong>Age:</strong> {age}</p>
          <p className="card-text mb-0">
            <strong>Is Student:</strong> {String(isStudent)}
          </p>
        </div>
      </div>

      {/* Hobbies Lists */}
      <div className="row justify-content-center">
        <div className="col-md-5">
          <h4 className="text-secondary">Hobbies (Rendered via For Loop):</h4>
          <ul className="custom-hobby-list">
            {renderHobbiesForLoop()}
          </ul>
        </div>

        <div className="col-md-5">
          <h4 className="text-secondary">Hobbies (Rendered via map()):</h4>
          <ul className="custom-hobby-list">
            {favoriteHobbies.map((hobby, index) => (
              <li key={`map-${index}`}>{hobby}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Section */}
      <div className="text-center mt-4">
        <button className="btn btn-primary btn-lg" onClick={handleShowEnthusiasm}>
          Show Enthusiasm
        </button>

        <p className="lead mt-3 fw-bold text-success" id="enthusiasm-message">
          {message}
        </p>
      </div>
    </div>
  );
}

export default App;