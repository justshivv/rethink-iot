import React from 'react';
import { ArrowUpRight, Minus } from 'lucide-react';

const Services = () => {
  return (
    <section className="w-full bg-white py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col xl:flex-row gap-16 md:gap-24 items-start">
          
          {/* LEFT SIDE: HEADLINE & TEXT */}
          <div className="w-full xl:w-1/3 xl:sticky xl:top-32">
            <h2 className="text-5xl md:text-7xl font-bold text-[#111] tracking-tight leading-[1.1] mb-8">
              Here's What <br />
              I Can Do To <br />
              Help You.
            </h2>
            
            <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-md">
              I offer creative support in areas where you need it most—whether it's designing a new product or building a robust web application.
            </p>
          </div>

          {/* RIGHT SIDE: 2x2 CARD GRID */}
          <div className="w-full xl:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* CARD 1: Web Design (Dark) */}
            <ServiceCard 
              title="Web Design"
              description="Crafting clean, responsive websites that not only look great, but work seamlessly across all devices."
              theme="dark"
            />

            {/* CARD 2: UI/UX Design (Dark) */}
            <ServiceCard 
              title="UI/UX Design"
              description="Designing thoughtful interfaces that are easy to use and visually engaging for your users."
              theme="dark"
            />

            {/* CARD 3: Front-End Development (HIGHLIGHT - Cyan) */}
            <ServiceCard 
              title="Front-End Development"
              description="Bringing designs to life with clean, scalable, and performance-driven code using modern tech stacks."
              theme="cyan" // <--- This matches the Yellow card in your ref, but using your Brand Cyan
            />

            {/* CARD 4: Branding (Dark) */}
            <ServiceCard 
              title="Branding & Identity"
              description="Helping define a visual identity that reflects your personality and connects with your audience."
              theme="dark"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

// Reusable Card Component
const ServiceCard = ({ title, description, theme }) => {
  // Define styles based on theme prop
  const isDark = theme === 'dark';
  
  const cardStyles = isDark 
    ? "bg-[#111] text-white hover:bg-black" 
    : "bg-cyan-400 text-black hover:bg-cyan-300"; // Cyan Highlight

  const lineStyles = isDark ? "bg-gray-600" : "bg-black";
  const descStyles = isDark ? "text-gray-400" : "text-gray-800";
  const iconStyles = isDark ? "text-white" : "text-black";

  return (
    <div className={`${cardStyles} rounded-[2rem] p-8 md:p-10 min-h-[320px] flex flex-col justify-between transition-colors duration-300 group cursor-pointer relative overflow-hidden`}>
      
      {/* Decorative Line above Title */}
      <div>
        <div className={`w-8 h-1 ${lineStyles} mb-6 rounded-full`}></div>
        <h3 className="text-3xl font-bold mb-4 leading-tight">{title}</h3>
        <p className={`${descStyles} text-sm md:text-base leading-relaxed max-w-xs`}>
          {description}
        </p>
      </div>

      {/* Bottom Action Area */}
      <div className="flex justify-end mt-8">
        <div className={`p-3 rounded-full border ${isDark ? 'border-gray-700 group-hover:bg-white group-hover:text-black' : 'border-black/20 group-hover:bg-black group-hover:text-white'} transition-all duration-300`}>
          <ArrowUpRight size={24} />
        </div>
      </div>

      {/* Optional: Subtle decoration for the Cyan card (like the circle in reference) */}
      {!isDark && (
         <div className="absolute -top-10 -right-10 w-40 h-40 border border-black/10 rounded-full"></div>
      )}
    </div>
  );
};

export default Services;