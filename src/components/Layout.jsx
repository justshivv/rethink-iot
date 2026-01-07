import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Twitter, Facebook, Globe, Linkedin } from 'lucide-react';
import Marquee from './Marquee';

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
        {/* LOGO IMAGE */}
        <Link to="/" className="shrink-0 flex items-center">
          <img
            src="\src\assets\img\logo-r2.png"
            alt="Rethink IoT Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* MENU ITEMS */}
        <div className="hidden md:flex bg-gray-100 p-1.5 rounded-full items-center">
          <NavLink to="/" label="Home" />
          <NavLink to="/about" label="About" />
          <NavLink to="/#projects" label="Products" />
        </div>

        {/* CONTACT BUTTON */}
        <div className="hidden md:block ml-auto">
          <ContactButton />
        </div>

        <div className="md:hidden ml-auto"></div>
      </nav>
    </>
  );
};

// --- UPDATED FOOTER TO MATCH SCREENSHOT ---
const Footer = () => {
  return (
    <footer className="w-full bg-white pt-20 pb-10 px-6 md:px-12 mt-auto border-t border-gray-100 font-sans">
      <div className="max-w-[1400px] mx-auto">

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 mb-20">

          {/* Left Column: Brand & Subscribe */}
          <div className="w-full lg:w-[35%]">
            <Link to="/" className="inline-block mb-6">
              <img
                src="\src\assets\img\logo-r2.png"
                alt="Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              We create smart, connected experiences that bridge the gap between physical hardware and digital software.
            </p>

            <div className="flex flex-col gap-3">
              <label className="text-gray-900 font-medium">Stay up to date</label>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-1.5 w-full max-w-md focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-3 py-2 text-gray-700 placeholder-gray-400 outline-none min-w-0"
                />
                <button className="bg-[#4F46E5] hover:bg-[#4338ca] text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors shrink-0">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="w-full lg:w-[60%] grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">

            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-gray-900 text-lg mb-2">Company</h4>
              <FooterLink to="#">Partners</FooterLink>
              <FooterLink to="#">Blog</FooterLink>
              <FooterLink to="#">Team</FooterLink>
              <FooterLink to="#">Careers</FooterLink>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-gray-900 text-lg mb-2">Resources</h4>
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="#">Support</FooterLink>
              <FooterLink to="#">Docs</FooterLink>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-gray-900 text-lg mb-2">About</h4>
              <FooterLink to="#">Terms</FooterLink>
              <FooterLink to="#">Privacy</FooterLink>
              <FooterLink to="/about">About US</FooterLink>
            </div>

          </div>
        </div>

        {/* Bottom Section: Divider & Copyright */}
        <div className="border-t border-gray-100 pt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2026 Rethink IoT. All rights reserved.</p>

          {/* Social Icons (Round with borders) */}
          <div className="flex gap-4">
            <SocialIcon Icon={Twitter} color="text-[#1DA1F2]" />
            <SocialIcon Icon={Facebook} color="text-[#4267B2]" />
            <SocialIcon Icon={Globe} color="text-gray-600" />
            <SocialIcon Icon={Linkedin} color="text-[#0077b5]" />
          </div>
        </div>

      </div>
    </footer>
  );
};

// Helper for Footer Links
const FooterLink = ({ to, children }) => (
  <Link to={to} className="text-gray-500 hover:text-[#4F46E5] transition-colors text-base font-medium">
    {children}
  </Link>
);

// Helper for Social Icons
const SocialIcon = ({ Icon, color }) => (
  <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all group">
    <Icon size={18} className={`${color} group-hover:scale-110 transition-transform`} />
  </a>
);

export { Navbar, Footer };