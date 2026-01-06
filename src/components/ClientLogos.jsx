import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion';

// Real Technologies & Services Data with Brand Colors
const technologies = [
  { name: "Vercel", logo: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png", color: "#000000" },
  { name: "MongoDB", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg", color: "#47A248" },
  { name: "Espressif", logo: "https://cdn.simpleicons.org/espressif/E7352C", color: "#E7352C" },
  { name: "Arduino", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/arduino/arduino-original.svg", color: "#00979D" },
  { name: "KiCad", logo: "https://cdn.simpleicons.org/kicad/314CB0", color: "#326CE5" },
  { name: "AWS", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", color: "#FF9900" },
  { name: "HTML5", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg", color: "#E34F26" },
  { name: "React", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg", color: "#61DAFB" },
  { name: "Tailwind", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg", color: "#38B2AC" },
  { name: "JavaScript", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
  { name: "Node.js", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg", color: "#339933" },
  { name: "Python", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg", color: "#3776AB" },
];

const allTech = [...technologies, ...technologies, ...technologies];

const ClientLogos = () => {
  const containerRef = useRef(null);
  
  // Mouse Position State for Spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // Dynamic Gradient (Spotlight) Style
  const spotlightStyle = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(6, 182, 212, 0.15), 
      transparent 80%
    )
  `;
  
  // Scroll Animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const x1 = useTransform(smoothProgress, [0, 1], ["0%", "-50%"]);
  const x2 = useTransform(smoothProgress, [0, 1], ["-50%", "0%"]);

  const half = Math.ceil(allTech.length / 2);
  const row1 = allTech.slice(0, half);
  const row2 = allTech.slice(half);

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="w-full py-24 bg-gray-50 overflow-hidden relative group"
    >
      {/* Static Ambient Blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-gray-100 to-gray-200 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Dynamic Spotlight Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlightStyle }}
      />

      <div className="max-w-[1400px] mx-auto px-6 mb-16 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#111]">
          Powering Your Next Project
        </h2>
        <p className="mt-4 text-gray-500 text-lg">
          We use the best tools in the industry to build scalable solutions.
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full relative z-10">
        
        {/* ROW 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-6 w-max pl-4">
          {row1.map((tech, i) => ( <GlassCapsule key={`r1-${i}`} item={tech} /> ))}
        </motion.div>

        {/* ROW 2 */}
        <motion.div style={{ x: x2 }} className="flex gap-6 w-max -ml-[500px]">
          {row2.map((tech, i) => ( <GlassCapsule key={`r2-${i}`} item={tech} /> ))}
        </motion.div>

      </div>
      
    </section>
  );
};

// CAPSULE GLASS CARD COMPONENT WITH NEON LOGO
const GlassCapsule = ({ item }) => (
  <motion.div 
    whileHover={{ 
      borderColor: item.color, 
      boxShadow: `0 0 20px ${item.color}40`, // Outer glow on card
      backgroundColor: "rgba(255, 255, 255, 0.8)" 
    }}
    initial={{ borderColor: "rgba(255, 255, 255, 0.5)", boxShadow: "0 0 0px transparent" }}
    transition={{ duration: 0.3 }}
    className="
      group/card flex items-center gap-4 px-6 py-3
      rounded-full
      bg-white/40 backdrop-blur-md 
      border
      shadow-sm
      cursor-pointer
    "
  >
    {/* 1. Removed the white bg wrapper <div>
      2. Applied filter directly to the image for the neon glow effect
    */}
    <img 
      src={item.logo} 
      alt={item.name} 
      className="w-8 h-8 object-contain shrink-0 group-hover/card:scale-110 transition-transform duration-300"
      style={{
        // This adds the neon glow matching the brand color
        filter: `drop-shadow(0 0 4px ${item.color})`
      }}
    />

    {/* Technology Name */}
    <span className="font-bold text-gray-800 text-lg tracking-wide group-hover/card:text-black whitespace-nowrap">
      {item.name}
    </span>
  </motion.div>
);

export default ClientLogos;