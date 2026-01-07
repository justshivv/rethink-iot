import React, { useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { useTransform, motion, useScroll } from 'framer-motion';
import { useProjects } from '../context/ProjectContext';
import { ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function Work() {
  const container = useRef(null);
  const { projects } = useProjects();
  
  // Use projects from Admin Panel or empty array
  const projectList = projects || [];

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <ReactLenis root>
      <Helmet>
        <title>Our Work - Rethink IoT</title>
        <meta name="description" content="Explore our selected works and case studies in IoT and product design." />
      </Helmet>
      <main className="bg-black w-full" ref={container}>
        
        {/* Header Section */}
        <section className="text-white h-[70vh] w-full bg-slate-950 grid place-content-center relative overflow-hidden">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

          <h1 className="2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%] relative z-10">
            Selected Works <br /> 
            <span className="text-cyan-400">Scroll Down 👇</span>
          </h1>
        </section>

        {/* Stacking Cards Section */}
        <section className="text-white w-full bg-slate-950 pb-20">
          {projectList.map((project, i) => {
            // Logic to stack cards nicely
            const targetScale = 1 - (projectList.length - i) * 0.05;
            
            // Generate distinct background colors
            const defaultColors = ['#1e293b', '#172554', '#312e81', '#4c0519', '#0f172a'];
            const cardColor = defaultColors[i % defaultColors.length];

            return (
              <Card
                key={project.id || i}
                i={i}
                url={project.image}
                title={project.title}
                color={cardColor}
                description={Array.isArray(project.tags) ? project.tags.join(' • ') : 'Product Design'} 
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>

        {/* Footer */}
        <footer className="group bg-slate-950 pb-40 pt-20">
          <h1 className="text-[12vw] leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear">
            Rethink IoT
          </h1>
        </footer>
      </main>
    </ReactLenis>
  );
}

const Card = ({
  i,
  title,
  description,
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
        className="flex flex-col relative -top-[25%] h-[450px] w-[80%] md:w-[70%] rounded-3xl p-6 md:p-10 origin-top shadow-2xl border border-white/10"
      >
        <h2 className="text-3xl md:text-4xl text-center font-bold text-white mb-6">{title}</h2>
        
        <div className="flex flex-col md:flex-row h-full gap-8">
          {/* Text Content */}
          <div className="w-full md:w-[40%] flex flex-col justify-center order-2 md:order-1">
            <p className="text-white/80 text-lg font-medium mb-6 uppercase tracking-wider">{description}</p>
            <span className="flex items-center gap-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Case study coming soon!");
                }}
                className="underline cursor-pointer font-bold text-white hover:opacity-80 transition text-xl"
              >
                View Case Study
              </a>
              <ArrowRight size={20} className="text-white" />
            </span>
          </div>

          {/* Image Container */}
          <div className="relative w-full md:w-[60%] h-full rounded-2xl overflow-hidden bg-black/20 order-1 md:order-2">
            <motion.div
              className="w-full h-full"
              style={{ scale: imageScale }}
            >
              <img 
                src={url} 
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