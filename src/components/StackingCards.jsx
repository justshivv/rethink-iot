import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Check, HeartHandshake } from 'lucide-react';

const cards = [
  {
    id: 1,
    number: "55+",
    text: "Countries served across the globe, bringing diverse perspectives to every project.",
    color: "bg-white",
    textColor: "text-[#3B82F6]", // Blue
    iconBg: "bg-[#3B82F6]",
    iconColor: "text-white",
    Icon: Globe,
    rotation: -5, // Slight tilt left
  },
  {
    id: 2,
    number: "300+",
    text: "We've successfully delivered more than 300 research projects around the world.",
    color: "bg-[#86D06D]", // Green
    textColor: "text-white",
    iconBg: "bg-white",
    iconColor: "text-[#86D06D]",
    Icon: Check,
    rotation: 2, // Slight tilt right
  },
  {
    id: 3,
    number: "40+",
    text: "From global brands to growing startups, more than 40 clients have partnered with us.",
    color: "bg-[#FF6B58]", // Coral/Red
    textColor: "text-white",
    iconBg: "bg-white",
    iconColor: "text-[#FF6B58]",
    Icon: HeartHandshake,
    rotation: -3, // Tilt left again
  },
];

export default function StackingCards() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-[#F9F8F4]">
      
      {/* Sticky Container for Content */}
      <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row items-center justify-center overflow-hidden px-6 md:px-12">
        
        {/* LEFT SIDE: TEXT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center h-full z-10 lg:pr-20">
          <h2 className="text-5xl md:text-7xl font-bold text-[#1a1a1a] leading-[1.1] mb-10 tracking-tight">
            A few numbers <br />
            behind the 
            <span className="relative inline-block ml-3">
              insights
              {/* Purple Squiggle SVG */}
              <svg 
                className="absolute -bottom-2 left-0 w-full h-3 md:h-4 text-[#D8B4FE]" 
                viewBox="0 0 100 20" 
                preserveAspectRatio="none"
              >
                <path 
                  d="M0 10 Q 25 20 50 10 T 100 10" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                />
              </svg>
            </span>
            <br />
            we deliver
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-gray-600 max-w-md leading-relaxed">
            <p>
              These numbers are more than just milestones. They represent the strength 
              of our connections, the consistency of our work, and the real-world 
              impact we help create for you.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: STACKING CARDS */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative flex items-center justify-center lg:justify-end perspective-1000">
          <div className="relative w-[320px] h-[380px] md:w-[400px] md:h-[480px]">
            {cards.map((card, index) => (
              <Card 
                key={card.id} 
                card={card} 
                index={index} 
                progress={scrollYProgress} 
                total={cards.length} 
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const Card = ({ card, index, progress, total }) => {
  // Logic: 
  // Card 1 is base (0 to 1). 
  // Card 2 comes in from 0.33 to 0.66. 
  // Card 3 comes in from 0.66 to 1.0.
  
  // Calculate start/end range for this specific card's animation
  const step = 1 / total;
  const start = step * index;
  const end = start + step;

  // Y Position: Starts lower (off screen or lower in stack), moves to 0 (stacked position)
  const y = useTransform(
    progress,
    [start, end], 
    [index === 0 ? 0 : 800, 0] // First card stays, others slide up from 800px
  );

  // Rotation: Interpolate from 0 to the card's specific tilt
  const rotate = useTransform(
    progress,
    [start, end],
    [0, card.rotation]
  );

  // Opacity: Fade in slightly as they enter
  const opacity = useTransform(
    progress,
    [start, start + 0.1], // Quick fade in at start of its range
    [0, 1]
  );

  return (
    <motion.div
      style={{ 
        y: index === 0 ? 0 : y, // Base card doesn't move Y
        rotate: rotate,
        zIndex: index, // Ensure correct stacking order
        opacity: index === 0 ? 1 : opacity
      }}
      className={`absolute inset-0 rounded-[40px] ${card.color} shadow-2xl p-8 flex flex-col justify-between border border-black/5 origin-bottom`}
    >
      {/* Icon Circle Top Right */}
      <div className="flex justify-end">
        <div className={`w-14 h-14 rounded-full ${card.iconBg} flex items-center justify-center shadow-sm`}>
          <card.Icon className={`w-7 h-7 ${card.iconColor}`} strokeWidth={2.5} />
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className={`text-6xl md:text-8xl font-bold mb-6 ${card.textColor} tracking-tight`}>
          {card.number}
        </h3>
        <p className={`text-lg md:text-xl font-medium leading-snug ${card.textColor === 'text-white' ? 'text-white/90' : 'text-gray-600'}`}>
          {card.text}
        </p>
      </div>
    </motion.div>
  );
};