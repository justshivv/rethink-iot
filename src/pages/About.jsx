import React from 'react';
import { motion } from 'framer-motion';
import { SmoothCursor } from '../components/ui/smooth-cursor'; 
// Import the new Cute Robot
import CuteRobot from '../components/CuteRobot';
import { ABOUT_VALUES } from '../lib/constants';
import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <Helmet>
        <title>About Us - Rethink IoT</title>
        <meta name="description" content="We are a team of dedicated designers and engineers building the future of IoT." />
      </Helmet>
      <SmoothCursor />

      {/* HEADER SECTION */}
      <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-20">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8">
          About Us
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl">
          We are a team of dedicated designers and engineers building the future of IoT.
        </p>
      </div>

      {/* INTERACTIVE CHARACTER SECTION */}
      <section className="w-full bg-white py-24 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          
          {/* Text Side */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
              Your Friendly <br /> 
              <span className="text-sky-400">Tech Companion</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Just like our friendly bot here, we believe technology should be approachable, helpful, and easy to interact with.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Give him a wave! He's always watching your cursor with a thumbs up.
            </p>
          </div>

          {/* Character Side */}
          <div className="flex justify-center md:justify-end">
            <CuteRobot />
          </div>

        </div>
      </section>

      {/* MORE CONTENT */}
      <section className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_VALUES.map((item) => (
                <div key={item.title} className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-500">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
      </section>

    </div>
  );
};

export default About;