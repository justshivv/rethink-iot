import React from 'react';
import { motion } from 'framer-motion';

export const LiquidGlassCard = ({ 
  children, 
  className = "", 
  glowIntensity = "md", 
  shadowIntensity = "md",
  blurIntensity = "md",
  borderRadius = "24px",
  ...props
}) => {
  
  // Opacity maps
  const glowMap = {
    sm: "bg-white/5",
    md: "bg-white/10",
    lg: "bg-white/20"
  };

  // Shadow maps
  const shadowMap = {
    sm: "shadow-lg",
    md: "shadow-xl",
    lg: "shadow-2xl"
  };

  // Blur maps
  const blurMap = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-xl"
  };

  return (
    <motion.div
      className={`relative overflow-hidden border border-white/20 ${glowMap[glowIntensity] || glowMap.md} ${shadowMap[shadowIntensity] || shadowMap.md} ${blurMap[blurIntensity] || blurMap.md} ${className}`}
      style={{ borderRadius }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      {...props}
    >
      {/* Glossy Sheen Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.05) 50%, transparent 80%)"
        }}
      />
      
      {/* Optional Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-noise pointer-events-none z-0 mix-blend-overlay"></div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Bottom Reflection Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>
    </motion.div>
  );
};

export default LiquidGlassCard;