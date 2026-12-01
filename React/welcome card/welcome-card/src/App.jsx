import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// 1. Import internal image from local project folder
import internalWelcomeImg from './images/welcome_pic.jpg';

function App() {
  // 2. Basic console logging when the app starts
  useEffect(() => {
    console.log("React app started");
  }, []);

  // 3. Name stored in a variable
  const userName = "Rahul";

  // 4. Public external image URL
  const externalWelcomeImg = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=500&q=80";

  // 5. Inline CSS object for the heading
  const headingStyle = {
    color: '#0d6efd',
    fontWeight: '700',
    letterSpacing: '0.5px',
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.08)'
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light py-4">
      <div className="card shadow border-0 p-4" style={{ maxWidth: '640px', width: '100%' }}>
        <div className="card-body text-center">

          {/* Personalized welcome message with inline CSS */}
          <h1 style={headingStyle} className="card-title fs-3 mb-4">
            Welcome to React Learning, {userName}
          </h1>

          {/* Two responsive images */}
          <div className="row g-4 justify-content-center align-items-center my-2">
            <div className="col-12 col-sm-6 d-flex flex-column align-items-center">
              <span className="badge bg-secondary mb-2">Internal Image</span>
              <img
                src={internalWelcomeImg}
                alt={`Internal welcome graphic for ${userName}`}
                className="img-fluid rounded"
                style={{ width: '200px', height: 'auto' }}
              />
            </div>

            <div className="col-12 col-sm-6 d-flex flex-column align-items-center">
              <span className="badge bg-info text-dark mb-2">External Image</span>
              <img
                src={externalWelcomeImg}
                alt="External coding setup"
                className="img-fluid rounded"
              />
            </div>
          </div>

          {/* Description styled with Bootstrap classes */}
          <p className="card-text text-muted lead fs-6 mt-4 mb-0">
            This is your first card with images and styles!
          </p>

        </div>
      </div>
    </div>
  );
}

export default App;