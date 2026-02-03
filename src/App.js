import React, { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { username, password });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo">
          <h1>Instagram</h1>
        </div>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
          />
          <button type="submit" className="login-button">Log In</button>
        </form>
        <div className="divider">
          <span>OR</span>
        </div>
        <div className="facebook-login">
          <a href="#" className="facebook-link">Log in with Facebook</a>
        </div>
        <div className="forgot-password">
          <a href="#" className="forgot-link">Forgot password?</a>
        </div>
      </div>
      <div className="signup-box">
        <p>Don't have an account? <a href="#" className="signup-link">Sign up</a></p>
      </div>
      <div className="get-app">
        <p>Get the app.</p>
        <div className="app-links">
          <a href="#" className="app-link">Get it on Google Play</a>
          <a href="#" className="app-link">Download on the App Store</a>
        </div>
      </div>
    </div>
  );
}

export default App;