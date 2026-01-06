import React, { useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { useTransform, motion, useScroll } from 'framer-motion';
import { useProjects } from '../context/ProjectContext';
import { ArrowUpRight } from 'lucide-react';

export default function StackingCards() {
  const container = useRef(null);
  const { projects } = useProjects();
  
  const projectList = projects || [];

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <ReactLenis root>
      <div className="bg-slate-950 w-full relative" ref={container}>
        
        {/* HEADER SECTION */}
        <section className="text-white h-[70vh] w-full bg-slate-950 grid place-content-center sticky top-0 z-0 overflow-hidden">
          
          {/* Background Grid */}
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

          {/* 3D OBJECT: Floating Neon Cube */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-0 opacity-40">
            <FloatingCube />
          </div>

          <h1 className="2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%] relative z-10">
            Selected Works <br /> 
            <span className="text-cyan-400">Scroll Down 👇</span>
          </h1>
        </section>

        {/* STACKING CARDS SECTION */}
        <section className="text-white w-full bg-slate-950 pb-40 relative z-10">
          {projectList.map((project, i) => {
            const targetScale = 1 - (projectList.length - i) * 0.05;
            const colors = ['#5196fd', '#8f89ff', '#13006c', '#ed649e', '#fd521a'];
            const color = colors[i % colors.length];

            return (
              <Card
                key={i}
                i={i}
                title={project.title}
                description={Array.isArray(project.tags) ? project.tags.join(' • ') : 'Product Design'}
                src={project.image}
                url="#"
                color={color}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>
      </div>
    </ReactLenis>
  );
}

const Card = ({
  i,
  title,
  description,
  src,
  url,
  color,
  progress,
  range,
  targetScale,
}) => {
  const container = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        // UPDATED WIDTH: Increased to w-[95%] md:w-[90%] (Was 80%/70%)
        className="flex flex-col relative -top-[25%] h-[500px] w-[95%] md:w-[90%] xl:w-[85%] rounded-[3rem] p-6 md:p-12 origin-top shadow-2xl border border-white/10"
      >
        <h2 className="text-3xl md:text-5xl text-center font-bold text-white mb-8">{title}</h2>
        
        <div className="flex flex-col md:flex-row h-full gap-8 md:gap-12">
          
          {/* Text Content */}
          <div className="w-full md:w-[35%] flex flex-col justify-center relative top-[5%]">
            <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed">{description}</p>
            <span className="flex items-center gap-2 pt-8">
              <a href={url} className="underline cursor-pointer font-bold text-white hover:opacity-80 text-xl">
                See Project
              </a>
              <ArrowUpRight size={24} className="text-white" />
            </span>
          </div>

          {/* Image Content */}
          <div className="relative w-full md:w-[65%] h-full rounded-3xl overflow-hidden bg-black/20 shadow-inner">
            <motion.div
              className="w-full h-full"
              style={{ scale: imageScale }}
            >
              <img
                src={src}
                alt={title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

// --- NEW 3D CUBE COMPONENT ---
const FloatingCube = () => {
  return (
    <div className="w-full h-full flex items-center justify-center [perspective:1000px]">
      <style>
        {`
          @keyframes spin-3d {
            0% { transform: rotateX(0deg) rotateY(0deg); }
            100% { transform: rotateX(360deg) rotateY(360deg); }
          }
        `}
      </style>
      <div 
        className="relative w-48 h-48 md:w-64 md:h-64"
        style={{
          transformStyle: 'preserve-3d',
          animation: 'spin-3d 20s linear infinite'
        }}
      >
        {/* FACES */}
        <CubeFace transform="translateZ(6rem)" />
        <CubeFace transform="rotateY(180deg) translateZ(6rem)" />
        <CubeFace transform="rotateY(90deg) translateZ(6rem)" />
        <CubeFace transform="rotateY(-90deg) translateZ(6rem)" />
        <CubeFace transform="rotateX(90deg) translateZ(6rem)" />
        <CubeFace transform="rotateX(-90deg) translateZ(6rem)" />
      </div>
    </div>
  );
};

const CubeFace = ({ transform }) => (
  <div 
    className="absolute inset-0 border-2 border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.1)]"
    style={{ transform }}
  >
    {/* Inner detail for tech look */}
    <div className="absolute inset-4 border border-cyan-500/20"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
  </div>
);