import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './CodeTerminal.css';

const CodeTerminal = () => {
  const containerRef = useRef(null);

  // Track scroll progress relative to this specific element
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // "start end": when top of element hits bottom of screen (start typing)
    // "center center": when center of element hits center of screen (finish typing)
    offset: ["start 90%", "center center"]
  });

  // Map scroll progress (0 to 1) to width percentage (0% to 100%)
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="flex items-center justify-center py-10">
      <div className="ct-card">
        <div className="ct-wrap">
          <div className="ct-terminal">
            
            {/* Header */}
            <hgroup className="ct-head">
              <p className="ct-title">
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M7 15L10 12L7 9M13 15H17M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z"></path>
                </svg>
                Terminal
              </p>
              <button type="button" tabIndex="-1" className="ct-copy_toggle">
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"></path>
                  <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"></path>
                </svg>
              </button>
            </hgroup>

            {/* Terminal Body */}
            <div className="ct-body">
              <pre className="ct-pre">
                <code>-&nbsp;</code>
                <code>npx&nbsp;</code>
                
                {/* The Animated Command Part */}
                <motion.code 
                  className="ct-cmd"
                  style={{ width }} // Width is controlled by scroll
                >
                  We will build something amazing together!
                </motion.code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeTerminal;