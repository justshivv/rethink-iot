import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CuteRobot = () => {
  const headRef = useRef(null);
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const [isWinking, setIsWinking] = useState(false);

  // Eye Tracking Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!headRef.current) return;

      const rect = headRef.current.getBoundingClientRect();
      const headCenterX = rect.left + rect.width / 2;
      const headCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - headCenterX;
      const dy = e.clientY - headCenterY;
      const angle = Math.atan2(dy, dx);
      
      // Limit eye movement distance
      const maxRadius = 10; 
      const distance = Math.min(maxRadius, Math.hypot(dx, dy) / 15);

      setPupilPos({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    // Auto Wink every few seconds
    const blinkInterval = setInterval(() => {
        setIsWinking(true);
        setTimeout(() => setIsWinking(false), 200);
    }, 4000);

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div className="relative w-80 h-96 flex flex-col items-center justify-center pointer-events-none select-none">
      
      {/* FLOATING ANIMATION */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex flex-col items-center"
      >
        
        {/* --- HEAD --- */}
        <div 
          ref={headRef}
          className="relative z-20 w-56 h-48 bg-white rounded-[40%] shadow-[inset_-10px_-10px_20px_rgba(0,160,255,0.2),_0_10px_30px_rgba(0,0,0,0.1)] flex flex-col items-center overflow-hidden"
          style={{
             background: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 100%)'
          }}
        >
          {/* Top Blue Patch (Hair/Helmet) */}
          <div className="absolute top-0 w-32 h-8 bg-sky-100 rounded-b-3xl opacity-80"></div>

          {/* Eyebrows */}
          <div className="absolute top-12 flex gap-8">
             <div className="w-10 h-3 bg-sky-300 rounded-full rotate-6 shadow-sm"></div>
             <div className="w-10 h-3 bg-sky-300 rounded-full -rotate-6 shadow-sm"></div>
          </div>

          {/* FACE AREA */}
          <div className="mt-20 flex gap-6 z-10">
            
            {/* Left Eye (Wink Logic) */}
            <div className="w-14 h-14 bg-black rounded-full relative flex items-center justify-center overflow-hidden shadow-inner border-4 border-sky-100">
               {isWinking ? (
                   <div className="w-8 h-2 bg-white rounded-full"></div> // Wink line
               ) : (
                   <motion.div 
                     className="w-full h-full relative"
                     animate={{ x: pupilPos.x, y: pupilPos.y }}
                   >
                       {/* Pupil */}
                       <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full"></div>
                       <div className="absolute top-8 left-3 w-2 h-2 bg-gray-500 rounded-full opacity-50"></div>
                   </motion.div>
               )}
            </div>

            {/* Right Eye */}
            <div className="w-14 h-14 bg-black rounded-full relative flex items-center justify-center overflow-hidden shadow-inner border-4 border-sky-100">
               <motion.div 
                  className="w-full h-full relative"
                  animate={{ x: pupilPos.x, y: pupilPos.y }}
               >
                   {/* Pupil */}
                   <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full"></div>
                   <div className="absolute top-8 left-3 w-2 h-2 bg-gray-500 rounded-full opacity-50"></div>
               </motion.div>
            </div>
          </div>

          {/* Mouth */}
          <div className="mt-4 w-10 h-3 bg-black/80 rounded-b-full opacity-80"></div>
          
          {/* Cheeks */}
          <div className="absolute top-28 left-4 w-6 h-3 bg-pink-300 rounded-full blur-md opacity-60"></div>
          <div className="absolute top-28 right-4 w-6 h-3 bg-pink-300 rounded-full blur-md opacity-60"></div>

        </div>

        {/* HEADPHONES (Ears) */}
        <div className="absolute top-16 -left-6 w-8 h-16 bg-white rounded-l-2xl border-r-4 border-sky-200 shadow-md z-10 flex items-center justify-center">
             <div className="w-4 h-10 bg-sky-400 rounded-full"></div>
        </div>
        <div className="absolute top-16 -right-6 w-8 h-16 bg-white rounded-r-2xl border-l-4 border-sky-200 shadow-md z-10 flex items-center justify-center">
             <div className="w-4 h-10 bg-sky-400 rounded-full"></div>
        </div>


        {/* --- NECK --- */}
        <div className="relative z-10 w-10 h-8 bg-gray-300 rounded-full -mt-2 shadow-inner bg-[repeating-linear-gradient(0deg,transparent,transparent_4px,#000_5px)] opacity-50"></div>


        {/* --- BODY --- */}
        <div className="relative z-10 w-36 h-28 bg-sky-300 rounded-[30px] shadow-lg flex flex-col items-center pt-4 overflow-hidden -mt-1">
           {/* Chest Plate */}
           <div className="w-20 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center border-b-4 border-sky-100">
              <div className="w-12 h-6 bg-gray-200 rounded-md flex items-center justify-center gap-2 shadow-inner">
                 <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                 <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse delay-75"></div>
              </div>
           </div>
           
           {/* Straps */}
           <div className="absolute top-0 left-6 w-4 h-full bg-white/30"></div>
           <div className="absolute top-0 right-6 w-4 h-full bg-white/30"></div>
        </div>

        {/* --- ARMS --- */}
        
        {/* Left Arm (Thumbs Up) */}
        <motion.div 
           className="absolute top-52 -left-12 flex flex-col items-end"
           initial={{ rotate: 0 }}
           animate={{ rotate: [0, -10, 0] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
             {/* Shoulder */}
             <div className="w-10 h-10 bg-white rounded-full shadow-md z-20"></div>
             {/* Arm Tube */}
             <div className="w-6 h-12 bg-gray-300 -mt-2 mr-2 rounded-full border-2 border-gray-400 shadow-inner"></div>
             {/* Hand */}
             <div className="w-12 h-12 bg-white rounded-full -mt-2 mr-1 border-4 border-sky-200 flex items-center justify-center shadow-md">
                 {/* Thumb */}
                 <div className="absolute -top-3 -right-1 w-6 h-10 bg-white rounded-full border-4 border-sky-200 rotate-12"></div>
             </div>
        </motion.div>

        {/* Right Arm (Relaxed) */}
        <div className="absolute top-52 -right-10 flex flex-col">
             {/* Shoulder */}
             <div className="w-10 h-10 bg-white rounded-full shadow-md z-20"></div>
             {/* Arm Tube */}
             <div className="w-6 h-16 bg-gray-300 -mt-2 ml-2 rounded-full border-2 border-gray-400 shadow-inner"></div>
             {/* Hand */}
             <div className="w-10 h-10 bg-white rounded-full -mt-2 ml-1 border-4 border-sky-200 shadow-md"></div>
        </div>

        {/* --- LEGS --- */}
        <div className="flex gap-4 -mt-4">
             {/* Left Leg */}
             <div className="flex flex-col items-center">
                 <div className="w-6 h-12 bg-gray-300 rounded-full border-2 border-gray-400"></div>
                 <div className="w-14 h-8 bg-white rounded-[20px_20px_10px_10px] border-b-4 border-sky-300 shadow-md -mt-2"></div>
             </div>
             {/* Right Leg */}
             <div className="flex flex-col items-center">
                 <div className="w-6 h-12 bg-gray-300 rounded-full border-2 border-gray-400"></div>
                 <div className="w-14 h-8 bg-white rounded-[20px_20px_10px_10px] border-b-4 border-sky-300 shadow-md -mt-2"></div>
             </div>
        </div>

      </motion.div>

      {/* SHADOW */}
      <div className="w-32 h-4 bg-black/10 blur-md rounded-[50%] mt-2"></div>

    </div>
  );
};

export default CuteRobot;