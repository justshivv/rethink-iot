import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Admin from './pages/Admin';

const Placeholder = ({ title }) => (
  <div className="min-h-[50vh] flex items-center justify-center text-3xl font-bold text-gray-300 pt-32">
    {title} Page Coming Soon
  </div>
);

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