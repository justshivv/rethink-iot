import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Admin from './pages/Admin';
import Placeholder from './components/Placeholder';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/contact" element={<Placeholder title="Contact" />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;