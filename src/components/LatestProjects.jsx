import React, { useState } from 'react';
import { useProjects } from '../context/ProjectContext';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const LatestProjects = () => {
  const { projects } = useProjects();
  const topProjects = projects.slice(0, 4);

  // State to track which card is active (expanded). Default to the first one.
  const [activeId, setActiveId] = useState(topProjects[0]?.id);

  return (
    <section className="w-full py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
             <span className="text-cyan-500 font-bold tracking-widest uppercase text-sm mb-2 block">Our Portfolio</span>
             <h2 className="text-4xl md:text-5xl font-bold text-[#111]">Selected Works</h2>
          </div>
          <Link to="/work" className="text-gray-500 font-medium hover:text-black transition-colors flex items-center gap-2">
            View All Projects <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* ELASTIC GALLERY CONTAINER 
            - Increased height slightly to h-[650px] to accommodate the buttons
        */}
        <div className="flex flex-col lg:flex-row gap-4 h-[650px] w-full">
          
          {topProjects.map((project) => {
            const isActive = activeId === project.id;

            // WRAPPER: Handles the flex expansion for both card and button
            return (
              <motion.div
                key={project.id}
                layout
                className={`flex flex-col gap-4 h-full transition-[flex] duration-700 ease-in-out ${
                  isActive ? 'flex-[3]' : 'flex-[1]'
                }`}
              >
                {/* 1. THE IMAGE CARD (Clickable, expands, NO TEXT) */}
                <motion.div
                   layout
                   onClick={() => setActiveId(project.id)}
                   onMouseEnter={() => setActiveId(project.id)}
                   // flex-grow ensures it fills the available vertical space
                   className="relative rounded-[2.5rem] overflow-hidden cursor-pointer flex-grow group"
                >
                   <img
                     src={project.image}
                     alt={project.title}
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                   />
                   {/* Subtle overlay for depth only */}
                   <div className={`absolute inset-0 bg-black transition-opacity duration-500 pointer-events-none ${isActive ? 'opacity-0' : 'opacity-10'}`} />
                </motion.div>

                {/* 2. THE PILL BUTTON BELOW (Clickable, triggers same expansion) */}
                <motion.button
                   layout
                   onClick={() => setActiveId(project.id)}
                   // Base styles + Conditional Active/Inactive Styles
                   className={`group rounded-full px-6 py-4 font-bold text-sm flex items-center justify-between transition-all duration-300 whitespace-nowrap shrink-0
                     ${isActive
                       ? 'bg-[#111] text-white' // Active: Black pill
                       : 'bg-gray-100 text-gray-900 hover:bg-gray-200' // Inactive: Gray pill
                     }
                   `}
                >
                   <span>{project.title}</span>
                   
                   {/* Arrow Icon: Only shows and rotates when active */}
                   <ArrowUpRight 
                     size={20} 
                     className={`transition-all duration-300 ${isActive ? 'rotate-45 opacity-100' : 'opacity-0 -translate-x-4'}`} 
                   />
                </motion.button>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default LatestProjects;