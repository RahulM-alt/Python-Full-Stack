import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import localProfilePic from './assets/profile-pic.jpg';

function App() {
  const personName = 'Jane Doe';
  const personDescription =
    'Frontend Developer & UI/UX enthusiast. Passionate about building modern, interactive, and responsive web applications.';
  const externalPicUrl =
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80';

  const cardStyle = {
    backgroundColor: '#ffffff',
    border: '2px solid #0d6efd',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    maxWidth: '500px',
    width: '100%',
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light p-3">
      <div style={cardStyle}>
        <h2 className="text-center text-primary fw-bold mb-3">
          {personName}
        </h2>

        <div className="row g-3 justify-content-center align-items-center my-2">
          <div className="col-6 text-center">
            <span className="badge bg-secondary mb-2 d-inline-block">
              Internal Image
            </span>
            <img
              src={localProfilePic}
              alt={personName}
              className="img-fluid rounded-circle border border-2 border-secondary"
              style={{ width: '130px', height: '130px', objectFit: 'cover' }}
            />
          </div>

          <div className="col-6 text-center">
            <span className="badge bg-info text-dark mb-2 d-inline-block">
              External Image
            </span>
            <img
              src={externalPicUrl}
              alt={personName}
              className="img-fluid rounded-circle border border-2 border-info"
              style={{ width: '130px', height: '130px', objectFit: 'cover' }}
            />
          </div>
        </div>

        <p className="text-muted text-center mt-3 mb-0 lead fs-6">
          {personDescription}
        </p>
      </div>
    </div>
  );
}

export default App;