import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import SocialGrid from './SocialGrid';
import LiquidGlassCard from './LiquidGlassCard';

const Philosophy = () => {
  const containerRef = useRef(null);
  
  // Motion values for cursor spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // Spotlight: White glow for dark background
  const background = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(255, 255, 255, 0.1),
      transparent 80%
    )
  `;

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-24 md:py-32 overflow-hidden flex items-center justify-center"
      style={{
        // FIXED: Deep Navy to Bright Cyan Gradient (matching your image)
        background: 'linear-gradient(180deg, #020617 0%, #06b6d4 100%)',
      }}
    >
      {/* Subtle Overlay to blend the gradient slightly */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Cursor Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background }}
      />

      {/* Main Content */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 md:px-6">
        <LiquidGlassCard
          glowIntensity="md"
          shadowIntensity="xl"
          borderRadius="24px"
          blurIntensity="md"
          className="p-10 md:p-20 bg-white/10 border-white/20" // Dark Theme Glass
        >
          <div className="max-w-4xl mx-auto text-center relative z-20">
            
            {/* Headline - White for Dark Background */}
            <h2 className="text-4xl md:text-6xl font-bold mb-12 text-white leading-tight drop-shadow-lg">
              We like to make smart <br />
              and seamless connections
            </h2>

            {/* Body Text - Light Gray for readability */}
            <div className="space-y-8 text-slate-100 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-medium shadow-black/20 drop-shadow-sm">
              <p>
                As IoT specialists with over 10 years of experience in the field, we are responsible 
                for bridging the gap between physical hardware and digital software. We create 
                intuitive dashboards that make complex device data easy to understand and control.
              </p>

              <p>
                With deep expertise in both firmware and full-stack development, we have worked on a 
                wide range of connected products. We understand user needs and design principles across 
                multiple platforms, such as web panels, mobile apps, and industrial controllers.
              </p>

              <p>
                Overall, our extensive experience in IoT system design makes us a valuable asset 
                to any team or project that requires robust, scalable, and user-friendly connected solutions.
              </p>
            </div>

            {/* Social Icons */}
            <div className="mt-16 flex flex-col items-center gap-8">
              <span className="font-bold text-sm uppercase tracking-widest text-white/80">Follow us on</span>
              <div className="scale-90 md:scale-100">
                <SocialGrid />
              </div>
            </div>

          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};

export default Philosophy;