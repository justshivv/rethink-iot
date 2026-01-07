import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Marquee from './Marquee';
import logo from '../assets/img/logo-r2.png';

// 1. THE CREATIVE CONTACT BUTTON COMPONENT
const ContactButton = () => {
  return (
    <Link to="/contact">
      <div className='group relative cursor-pointer p-2 w-32 border border-gray-200 bg-white rounded-full overflow-hidden text-black text-center font-semibold shadow-sm hover:shadow-md transition-shadow'>
        
        {/* Initial Text */}
        <span className='translate-x-1 group-hover:translate-x-12 group-hover:opacity-0 transition-all duration-300 inline-block'>
          Contact
        </span>
        
        {/* Hover Text & Icon (Slides in) */}
        <div className='flex gap-2 text-white z-10 items-center absolute top-0 h-full w-full justify-center translate-x-12 opacity-0 group-hover:-translate-x-1 group-hover:opacity-100 transition-all duration-300'>
          <span>Contact</span>
          <ArrowRight size={16} />
        </div>
        
        {/* The Expanding Circle Background */}
        <div className='absolute top-[40%] left-[20%] h-2 w-2 group-hover:h-full group-hover:w-full rounded-lg bg-black scale-[1] group-hover:bg-black group-hover:scale-[1.8] transition-all duration-300 group-hover:top-[0%] group-hover:left-[0%]'></div>
      </div>
    </Link>
  );
};

// Hybrid Nav Link (Page Route + Scroll Anchor)
const NavLink = ({ to, label }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = 
    location.pathname === to || 
    (to.includes('#') && location.hash === to.substring(1));

  const handleClick = (e) => {
    if (!to.includes('#')) return; 

    e.preventDefault();
    const [path, hash] = to.split('#');

    if (location.pathname !== path) {
      navigate(path);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(hash);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`px-6 py-2.5 rounded-full text-base font-medium transition-all duration-300
        ${isActive 
          ? "bg-white text-black shadow-sm font-bold" 
          : "text-gray-500 hover:text-black"
        }
      `}
    >
      {label}
    </Link>
  );
};

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <>
      <Marquee />

      <nav 
        className={`sticky top-0 z-[100] w-full bg-white/80 backdrop-blur-md shadow-sm py-4 px-6 md:px-12 flex items-center justify-start gap-12 transition-all duration-500 ease-in-out border-b border-gray-100
          ${isVisible 
            ? "translate-y-0 opacity-100" 
            : "-translate-y-full opacity-0 pointer-events-none"
          }
        `}
      >
        {/* 1. LOGO IMAGE (Replaced Text) */}
        <Link to="/" className="shrink-0 flex items-center">
          <img 
            src={logo}
            alt="Rethink IoT Logo" 
            className="h-10 w-auto object-contain" // Adjust h-10 to fit your preference
          />
        </Link>

        {/* 2. MENU ITEMS */}
        <div className="hidden md:flex bg-gray-100 p-1.5 rounded-full items-center">
          <NavLink to="/" label="Home" />
          <NavLink to="/about" label="About" />
          <NavLink to="/#projects" label="Products" />
        </div>

        {/* 3. RIGHT SIDE: CONTACT BUTTON (Pushed to end) */}
        <div className="hidden md:block ml-auto">
          <ContactButton />
        </div>

        {/* Mobile Spacer (Keeps layout stable on small screens) */}
        <div className="md:hidden ml-auto"></div>

      </nav>
    </>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-20 pb-10 px-6 md:px-12 mt-auto border-t border-gray-50">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-10">
          <div className="w-full md:w-auto">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Be Creative,<br />Be Solutive
            </h2>
            <div className="flex items-center gap-2 bg-cyan-100 p-2 rounded-full pl-6 w-full md:w-[400px]">
              <input type="email" placeholder="Enter your email" className="bg-transparent outline-none flex-1 placeholder-gray-500 min-w-0" />
              <button className="bg-black text-white p-4 rounded-full hover:bg-gray-800 transition shrink-0">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="flex gap-16 text-gray-500">
             <div className="flex flex-col gap-4">
                <span className="font-bold text-black">Navigation</span>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/work">Projects</Link>
             </div>
             <div className="flex flex-col gap-4">
                <span className="font-bold text-black">Social</span>
                <a href="#">LinkedIn</a>
                <a href="#">Twitter</a>
                <a href="#">Instagram</a>
             </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Rethink IoT. All rights reserved.</p>
          <div className="flex gap-6">
             <a href="#" className="hover:text-black">Privacy Policy</a>
             <a href="#" className="hover:text-black">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Navbar, Footer };