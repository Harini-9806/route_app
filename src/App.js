import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#ddd" }}>
        <Link to="/" style={{ margin: "10px" }}>HOME</Link>
        <Link to="/about" style={{ margin: "10px" }}>ABOUT</Link>
        <Link to="/gallery" style={{ margin: "10px" }}>GALLERY</Link>
        <Link to="/contact" style={{ margin: "10px" }}>CONTACT US</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
