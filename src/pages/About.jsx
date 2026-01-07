import React from 'react';
// REMOVED: import { SmoothCursor } from '../components/ui/smooth-cursor';
import AboutHero from '../components/AboutHero';

const About = () => {
  return (
    <div className="w-full bg-[#F9F8F4] min-h-screen">
      {/* REMOVED: <SmoothCursor /> */}

      {/* NEW HERO SECTION (Bubbles + Nav Pill) */}
      <AboutHero />

      {/* VALUES SECTION */}
      <section className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Vision', 'Mission', 'Values'].map((item) => (
                <div key={item} className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-[#1a1a1a]">{item}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        We aim to make IoT accessible to everyone through smart design, robust engineering, and human-centric solutions.
                    </p>
                </div>
            ))}
        </div>
      </section>

    </div>
  );
};

export default About;