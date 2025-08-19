import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import Cart from "./Cart";

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <div className="container">
        {/* Website Logo and Name */}
        <header
          className="header"
          
        >
          <img
            src="/images/logo.jpg" // Adjust the file name to match your logo file
            alt="Cartify Logo"
            style={{ width: "80px", height: "80px", marginRight: "10px" }}
          />
          <h1 style={{ margin: 0 }}>Cartify</h1>
        </header>

        {/* Navigation Bar */}
        <nav className="navbar" style={{ display: "flex", justifyContent: "space-around", marginBottom: "20px" }}>
          {/* Show Login/Register if not logged in */}
          {!loggedIn && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
          
          {/* Show Home/Cart if logged in */}
          {loggedIn && (
            <>
              <Link to="/home">Home</Link>
              <Link to="/cart">Cart ({cart.length})</Link>
              <button
                onClick={() => setLoggedIn(false)}
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  color: "#007bff",
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/home"
            element={loggedIn ? <Home cart={cart} setCart={setCart} /> : <Navigate to="/login" />}
          />
          <Route
            path="/cart"
            element={loggedIn ? <Cart cart={cart} setCart={setCart} /> : <Navigate to="/login" />}
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
