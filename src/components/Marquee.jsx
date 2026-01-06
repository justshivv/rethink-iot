import React from 'react';
import { Cpu, Wifi, Globe, Database, Server, Smartphone, Code, Radio } from 'lucide-react';

const Marquee = () => {
  // Mapping specific services to specific tech icons for a "random" but consistent look
  const services = [
    { text: "IOT", icon: Wifi },
    { text: "WEB DESIGN", icon: Globe },
    { text: "APP DEVELOPMENT", icon: Smartphone },
    { text: "UI/UX", icon: Code },
    { text: "SEO", icon: Database },
    { text: "DIGITAL MARKETING", icon: Server },
    { text: "CLOUD SYSTEMS", icon: Radio },
    { text: "HARDWARE", icon: Cpu }
  ];

  return (
    <div className="relative w-full z-[60]">
      
      {/* ANIMATED GRADIENT BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-lime-400 to-purple-400 animate-gradient-x opacity-90" />

      {/* MOVING STRIP CONTAINER 
          - 'group': Allows us to control children on hover.
          - 'backdrop-blur-sm': Adds that modern glass feel over the code.
      */}
      <div className="relative bg-black/90 py-3 border-b border-white/10 overflow-hidden flex backdrop-blur-sm group">
        
        {/* ANIMATION WRAPPERS 
           - 'animate-marquee': Runs the infinite loop.
           - 'group-hover:[animation-play-state:paused]': This MAGICALLY stops the text when you hover anywhere on the strip.
        */}
        <div className="animate-marquee flex items-center whitespace-nowrap text-white group-hover:[animation-play-state:paused]">
          <MarqueeContent services={services} />
        </div>
        
        {/* Duplicate content for seamless infinite loop */}
        <div className="animate-marquee flex items-center whitespace-nowrap text-white group-hover:[animation-play-state:paused]" aria-hidden="true">
          <MarqueeContent services={services} />
        </div>

      </div>
    </div>
  );
};

const MarqueeContent = ({ services }) => (
  <div className="flex items-center gap-12 shrink-0 pr-12">
    {services.map((item, index) => {
      const Icon = item.icon;
      return (
        <React.Fragment key={index}>
          {/* The Text */}
          <span className="text-xl md:text-2xl font-bold uppercase tracking-widest font-mono text-white">
            {item.text}
          </span>

          {/* The Tech Icon (Replaces the Star) */}
          <Icon className="text-lime-300 w-6 h-6 shrink-0 opacity-80" />
        </React.Fragment>
      );
    })}
  </div>
);

export default Marquee;