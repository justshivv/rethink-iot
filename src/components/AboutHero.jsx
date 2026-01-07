import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ... (Keep rawLogos array and generateBubbles function exactly as they were) ...
// 1. Data with Brand Colors (Same as before)
const rawLogos = [
  { id: 'vercel', name: "Vercel", color: "#000000", logo: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png" },
  { id: 'mongo', name: "MongoDB", color: "#47A248", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" },
  { id: 'espressif', name: "Espressif", color: "#E7352C", logo: "https://cdn.simpleicons.org/espressif/E7352C" },
  { id: 'arduino', name: "Arduino", color: "#00979D", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/arduino/arduino-original.svg" },
  { id: 'kicad', name: "KiCad", color: "#326CE5", logo: "https://cdn.simpleicons.org/kicad/314CB0" },
  { id: 'aws', name: "AWS", color: "#FF9900", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
  { id: 'react', name: "React", color: "#61DAFB", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
  { id: 'tailwind', name: "Tailwind", color: "#38B2AC", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
  { id: 'js', name: "JavaScript", color: "#F7DF1E", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
  { id: 'node', name: "Node.js", color: "#339933", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
  { id: 'python', name: "Python", color: "#3776AB", logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" },
];

const generateBubbles = () => {
  const LANE_COUNT = 6; 
  const BUBBLES_PER_LANE = 4;
  const generated = [];

  for (let lane = 0; lane < LANE_COUNT; lane++) {
    for (let i = 0; i < BUBBLES_PER_LANE; i++) {
      const tech = rawLogos[(lane + i) % rawLogos.length];
      const laneWidth = 100 / LANE_COUNT;
      const baseLeft = lane * laneWidth; 
      const jitter = (Math.random() * (laneWidth / 2));
      const left = baseLeft + jitter;

      const baseDelay = i * 8; 
      const randomDelay = Math.random() * 3;
      const delay = baseDelay + randomDelay + (lane * 1.5);

      generated.push({
        ...tech,
        uniqueId: `${tech.id}-${lane}-${i}`,
        left: left, 
        delay: delay,
        duration: 20 + Math.random() * 2, 
        scale: 0.8 + Math.random() * 0.3,
      });
    }
  }
  return generated;
};

const AboutHero = () => {
  const [bubbles, setBubbles] = useState([]);
  const [activeTab, setActiveTab] = useState('About');

  useEffect(() => {
    setBubbles(generateBubbles());
  }, []);

  const tabs = ['About', 'Why Us', 'Process', 'Difference', 'Team'];

  return (
    <section className="relative w-full h-screen bg-[#F9F8F4] overflow-hidden flex flex-col justify-between">
      
      {/* BUBBLES */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AnimatePresence>
          {bubbles.map((bubble) => (
            <FloatingBubble key={bubble.uniqueId} data={bubble} />
          ))}
        </AnimatePresence>
      </div>

      {/* CONTENT WITH WIDER, SHORTER CARD */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 text-center pt-20 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          // UPDATED CLASSES:
          // max-w-6xl (Wider)
          // py-12 px-10 (Reduced vertical padding compared to p-16)
          className="bg-white/30 backdrop-blur-xl border border-white/50 py-12 px-10 rounded-[3rem] shadow-2xl shadow-black/5 w-full max-w-6xl flex flex-col items-center"
        >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-[6rem] leading-none font-semibold text-[#1a1a1a] mb-6 tracking-tight pointer-events-auto"
            >
              We are <br />
              Rethink IoT<span className="text-4xl align-top text-gray-400">+</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed font-medium pointer-events-auto"
            >
              Rethink IoT is a global qualitative research agency that helps brands 
              connect with real people — in every market, and on their terms.
            </motion.p>
        </motion.div>
      </div>

      {/* BOTTOM NAV */}
      <div className="relative z-20 w-full flex flex-col items-center pointer-events-none">
        
        <div className="bg-white px-10 py-5 rounded-full shadow-2xl flex gap-8 md:gap-12 mb-[-2.5rem] z-30 items-center justify-center pointer-events-auto">
            {tabs.map((item) => (
                <button 
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`
                    relative font-bold text-sm md:text-base tracking-wide transition-colors duration-300
                    ${activeTab === item ? "text-black" : "text-gray-500 hover:text-black"}
                  `}
                >
                    {item}
                    {activeTab === item && (
                      <motion.div 
                        layoutId="active-dash"
                        className="absolute -bottom-2 left-0 right-0 mx-auto w-4 h-[3px] bg-black rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                </button>
            ))}
        </div>

        <div className="w-full h-24 bg-[#95D96D] rounded-t-[50%] scale-x-125"></div>
      </div>

    </section>
  );
};

// ... (FloatingBubble component remains exactly the same as before) ...
const FloatingBubble = ({ data }) => {
  const [isPopped, setIsPopped] = useState(false);
  const [particles, setParticles] = useState([]);
  const bubbleRef = useRef(null);

  const createParticles = () => {
    const particleCount = 12;
    const newParticles = [];
    for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * 360;
        const distance = 60 + Math.random() * 40; 
        newParticles.push({
            id: i,
            x: Math.cos(angle * Math.PI / 180) * distance,
            y: Math.sin(angle * Math.PI / 180) * distance,
            rotate: Math.random() * 360,
            scale: 0.5 + Math.random() * 0.5
        });
    }
    setParticles(newParticles);
  };

  const handlePop = () => {
    if (isPopped) return;
    createParticles();
    setIsPopped(true);
  };

  return (
    <motion.div
      ref={bubbleRef}
      initial={{ top: "110%" }}
      animate={{ top: isPopped ? bubbleRef.current?.offsetTop : "-20%" }}
      transition={{ 
        top: { duration: isPopped ? 0 : data.duration, repeat: isPopped ? 0 : Infinity, ease: "linear", delay: data.delay }
      }}
      className="absolute pointer-events-auto cursor-crosshair z-10"
      style={{ left: `${data.left}%` }}
      onClick={handlePop}
    >
      <AnimatePresence>
        {!isPopped && (
          <motion.div
            style={{
                borderColor: `${data.color}40`, 
                boxShadow: `0 0 15px ${data.color}30` 
            }}
            whileHover={{ 
              scale: 1.1,
              borderColor: data.color, 
              boxShadow: `0 0 25px ${data.color}80, inset 0 0 15px ${data.color}20` 
            }}
            exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.15 } }}
            className="w-16 h-16 md:w-20 md:h-20 bg-white/30 backdrop-blur-md border-[1.5px] rounded-full flex items-center justify-center p-3 transition-all duration-300 relative"
          >
            <img 
              src={data.logo} 
              alt={data.name} 
              className="w-full h-full object-contain opacity-90 hover:opacity-100 transition-opacity" 
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {isPopped && particles.map(particle => (
            <motion.div
                key={particle.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: particle.scale }}
                animate={{ 
                    x: particle.x, 
                    y: particle.y, 
                    opacity: 0, 
                    scale: 0,
                    rotate: particle.rotate
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ backgroundColor: data.color }}
                className="absolute top-1/2 left-1/2 w-3 h-2 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            />
        ))}
      </AnimatePresence>

    </motion.div>
  );
};

export default AboutHero;