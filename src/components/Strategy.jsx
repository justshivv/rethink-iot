import React from 'react';
import { ArrowRight } from 'lucide-react';

const Strategy = () => {
  const strategies = [
    {
      id: "01",
      title: "SEO Marketing",
      description: "Let's craft effective digital marketing strategies that connect your brand with the right audience.",
      bgColor: "bg-[#E6E9FA]", // Pastel Blue/Periwinkle
      dotColor: "bg-[#B5BFE0]",
      buttonDot: "bg-[#B5BFE0]" 
    },
    {
      id: "02", // Reset numbering or keep sequential as per image (Image shows 01 for all, assume meant to be 02, 03)
      title: "Content Marketing",
      description: "Let's craft effective digital marketing strategies that connect your brand with the right audience.",
      bgColor: "bg-[#FFF6E0]", // Pastel Yellow/Cream
      dotColor: "bg-[#EAD8A0]",
      buttonDot: "bg-[#EAD8A0]"
    },
    {
      id: "03",
      title: "Social Marketing",
      description: "Let's craft effective digital marketing strategies that connect your brand with the right audience.",
      bgColor: "bg-[#F4E6FA]", // Pastel Purple/Lavender
      dotColor: "bg-[#D6B3E8]",
      buttonDot: "bg-[#D6B3E8]"
    }
  ];

  return (
    <section className="w-full py-24 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight leading-[1.1]">
            Tailored digital marketing <br />
            strategy solutions
          </h2>
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Let&apos;s craft effective digital marketing strategies that connect your brand
            with the right audience. Together, we&apos;ll drive measurable results.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {strategies.map((item, index) => (
            <div 
              key={index} 
              className={`${item.bgColor} rounded-[3rem] p-10 md:p-12 flex flex-col justify-between min-h-[450px] transition-transform duration-300 hover:-translate-y-2 cursor-pointer`}
            >
              <div>
                {/* Number */}
                <span className="text-sm font-medium text-gray-500 mb-8 block">
                  {item.id}
                </span>
                
                {/* Title */}
                <h3 className="text-4xl font-bold text-black mb-6 leading-tight">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-base leading-relaxed mb-8">
                  {item.description}
                </p>
              </div>

              {/* View Details Button */}
              <div>
                <button className="bg-white rounded-full px-6 py-3 md:px-8 md:py-4 flex items-center gap-3 text-sm font-bold text-black shadow-sm hover:shadow-md transition-shadow">
                  View Details
                  <span className={`w-2 h-2 rounded-full ${item.buttonDot}`}></span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM ACTION BUTTON */}
        <div className="flex justify-center">
          <button className="bg-[#D8B4FE] hover:bg-[#c084fc] text-black text-lg font-bold px-10 py-4 rounded-full flex items-center gap-3 transition-colors duration-300">
            View Services
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Strategy;