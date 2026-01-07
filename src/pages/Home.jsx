import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Services from '../components/Services';
import Strategy from '../components/Strategy';
import ClientLogos from '../components/ClientLogos';
import StackingCards from '../components/StackingCards';
import AnimatedHero from '../components/AnimatedHero';
import CodeTerminal from '../components/CodeTerminal';

// Import the new Button
import DiscoverButton from '../components/DiscoverButton';
import { SmoothCursor } from '../components/ui/smooth-cursor';
import { CLIENT_AVATARS, COMPANY_LOGOS } from '../lib/constants';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  return (
    <div className="w-full">
      <Helmet>
        <title>Rethink IoT - Designing for Amazing People</title>
        <meta name="description" content="Designing user interfaces for over 10 years as visual designer. We build smart, connected experiences." />
      </Helmet>
      <SmoothCursor
        size={25}
        color="blue"
        showTrail={true}
        trailLength={8}
        magneticDistance={60}
        magneticElements="[data-magnetic]"
        springConfig={{
          damping: 50,
          stiffness: 450,
          mass: 0.8,
          restDelta: 0.001
        }}
      />
      {/* Hero Section */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-20 md:pt-12 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Content */}
          <div className="z-10 relative order-2 md:order-1">
            <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-900">MGR</h5>
            <h1 className="text-5xl md:text-[5.5rem] font-bold leading-[1.1] mb-8 text-[#111]">
              Designing for <br />
              Amazing <br />
              People
            </h1>
            <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-md leading-relaxed">
              Designing user interfaces for over 10 years as visual designer. We build smart, connected experiences.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">

              {/* --- REPLACED BUTTON HERE --- */}
              <Link to="/about">
                <DiscoverButton />
              </Link>
              {/* ---------------------------- */}

              <div className="flex items-center gap-3">
                <div className="flex -space-x-4">
                  {CLIENT_AVATARS.map((client) => (
                    <div key={client.id} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                      <img src={client.image} alt={client.alt} className="w-full h-full object-cover grayscale" />
                    </div>
                  ))}
                </div>
                <div className="font-bold text-gray-700">1K+ <span className="font-normal text-gray-500">Client</span></div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="order-1 md:order-2 flex justify-center w-full">
            <AnimatedHero />
          </div>
        </div>
      </div>

      {/* NEW: Terminal Section */}
      <section className="w-full bg-slate-50 py-20 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-8 text-center">Install & Get Started</h2>
          <CodeTerminal />
        </div>
      </section>

      {/* STACKING CARDS SECTION */}
      <StackingCards />

      <ClientLogos />
      <Strategy />
      <Services />

      {/* Logos Section */}
      <section className="py-24 text-center bg-white w-full">
        <h3 className="text-3xl md:text-4xl font-bold mb-16 text-[#111]">Companies I've <br /> Worked with</h3>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 px-6">
          {COMPANY_LOGOS.map((logo, index) => (
            <div key={index} className="w-28 h-28 md:w-40 md:h-40 rounded-full bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex items-center justify-center p-6 group cursor-pointer">
              <span className="font-black text-lg md:text-2xl text-gray-800 group-hover:scale-110 transition-transform">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;