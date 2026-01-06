import React, { useRef } from 'react';
// FIX: Import only AnimatedBeam and Circle. We define Icons locally.
import { AnimatedBeam, Circle } from './ui/animated-beam';
// FIX: Import icons directly from lucide-react or use <img>
import { User, Zap, Triangle } from 'lucide-react';

// --- ICONS DEFINITION MOVED HERE TO FIX VITE ERROR ---
const Icons = {
  user: () => <User className="h-6 w-6 text-slate-600" />,
  // The Central Hub Logo
  logo: () => (
    <div className="h-full w-full bg-black rounded-lg flex items-center justify-center">
       <div className="flex gap-0.5">
          <div className="w-2 h-4 bg-white rounded-[1px] opacity-80"></div>
          <div className="w-2 h-4 bg-white rounded-[1px]"></div>
       </div>
    </div>
  ),
  typescript: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TS" className="w-6 h-6" />,
  tailwindcss: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" className="w-6 h-6" />,
  gsap: () => <Zap className="h-6 w-6 text-green-500 fill-green-100" />,
  reactjs: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-6 h-6" />,
  framer: () => <Triangle className="h-6 w-6 text-black fill-black" />,
};

export default function AnimatedHero() {
  const containerRef = useRef(null);
  const div1Ref = useRef(null); 
  const div2Ref = useRef(null); 
  const div3Ref = useRef(null); 
  const div4Ref = useRef(null); 
  const div5Ref = useRef(null); 
  const div6Ref = useRef(null); 
  const div7Ref = useRef(null); 

  return (
    <div
      className="relative flex h-[500px] w-full items-center justify-center bg-transparent"
      ref={containerRef}
    >
      <div className="flex h-full w-full flex-row items-center justify-between p-10 max-w-[800px] relative z-20">
        
        {/* LEFT COLUMN: 5 Icons */}
        <div className="flex flex-col justify-between h-[350px] z-20">
          <Circle ref={div1Ref}><Icons.typescript /></Circle>
          <Circle ref={div2Ref}><Icons.tailwindcss /></Circle>
          <Circle ref={div3Ref}><Icons.gsap /></Circle>
          <Circle ref={div4Ref}><Icons.reactjs /></Circle>
          <Circle ref={div5Ref}><Icons.framer /></Circle>
        </div>

        {/* CENTER: The Hub */}
        <div className="flex flex-col justify-center z-20">
          <Circle ref={div6Ref} className="h-20 w-20 shadow-xl border-none ring-4 ring-slate-50">
            <Icons.logo />
          </Circle>
        </div>

        {/* RIGHT: The User */}
        <div className="flex flex-col justify-center z-20">
          <Circle ref={div7Ref} className="h-16 w-16">
            <Icons.user />
          </Circle>
        </div>
      </div>

      {/* --- BEAMS CONFIGURATION --- */}
      
      {/* 1. Top (TS) -> Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div1Ref}
        toRef={div6Ref}
        dotted
        duration={3}
        delay={0.2} 
        curvature={-50} 
        pathColor="#94a3b8" 
        pathOpacity={0.4}
        gradientStartColor="#00E5FF" 
        gradientStopColor="#2563EB"  
      />

      {/* 2. Mid-Top (Tailwind) -> Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div2Ref}
        toRef={div6Ref}
        dotted
        duration={3}
        delay={1.2} 
        curvature={-25} 
        pathColor="#94a3b8"
        pathOpacity={0.4}
        gradientStartColor="#00E5FF"
        gradientStopColor="#2563EB"
      />

      {/* 3. Middle (GSAP) -> Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div3Ref}
        toRef={div6Ref}
        dotted
        duration={3}
        delay={0}
        curvature={0}
        pathColor="#94a3b8"
        pathOpacity={0.4}
        gradientStartColor="#00E5FF"
        gradientStopColor="#2563EB"
      />

      {/* 4. Mid-Bottom (React) -> Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div4Ref}
        toRef={div6Ref}
        dotted
        duration={3}
        delay={0.8}
        curvature={25}
        pathColor="#94a3b8"
        pathOpacity={0.4}
        gradientStartColor="#00E5FF"
        gradientStopColor="#2563EB"
      />

      {/* 5. Bottom (Framer) -> Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div5Ref}
        toRef={div6Ref}
        dotted
        duration={3}
        delay={1.8}
        curvature={50}
        pathColor="#94a3b8"
        pathOpacity={0.4}
        gradientStartColor="#00E5FF"
        gradientStopColor="#2563EB"
      />

      {/* 6. OUTGOING: Hub -> User (Synchronized) */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div6Ref}
        toRef={div7Ref}
        dotted
        duration={2} 
        delay={2.2} // Wait for others to arrive
        curvature={0}
        pathColor="#94a3b8"
        pathOpacity={0.4}
        gradientStartColor="#00E5FF"
        gradientStopColor="#2563EB"
      />

    </div>
  );
}