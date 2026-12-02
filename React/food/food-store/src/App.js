import React, { useState } from 'react';

function FavoriteFoods() {
  // Array of favorite foods
  const foods = ['chicken mandi', 'fired rice', 'mutton briyani', 'noodles', 'panner chesse dosa'];

  // State to track the currently selected food message
  const [message, setMessage] = useState('Select a food that you love!');

  // Handler to update the message when a food button is clicked
  const handleSelectFood = (foodName) => {
    setMessage(`I love ${foodName}!`);
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <h2 className="mb-3 text-primary">My Favorite Foods</h2>

      {/* List of Foods */}
      <ul className="list-group mb-4">
        {foods.map((food, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>{food}</span>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleSelectFood(food)}
            >
              Select
            </button>
          </li>
        ))}
      </ul>

      {/* Message Output */}
      <div className="alert alert-info text-center fw-bold" role="alert">
        {message}
      </div>
    </div>
  );
}

export default FavoriteFoods;