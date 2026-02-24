
import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    {
      url: 'https://horizons-cdn.hostinger.com/87663409-ac2e-4d6a-a1a8-c6a8677dc2f0/987c3d3bcf496b75799d9b5f2f6b5e37.jpg',
      alt: 'Neon Logo',
      caption: 'Neon Logo',
    },
    {
      url: 'https://horizons-cdn.hostinger.com/87663409-ac2e-4d6a-a1a8-c6a8677dc2f0/66e085e25ed7721ee3a90daf9676d08c.jpg',
      alt: 'Momos',
      caption: 'Momos',
    },
    {
      url: 'https://horizons-cdn.hostinger.com/87663409-ac2e-4d6a-a1a8-c6a8677dc2f0/7a8083fb604a6b288231bdb8007e43f4.jpg',
      alt: 'Full Menu',
      caption: 'Full Menu',
    },
    {
      url: 'https://horizons-cdn.hostinger.com/87663409-ac2e-4d6a-a1a8-c6a8677dc2f0/13720d72f010331005b7d714f2bc65d1.jpg',
      alt: 'Storefront',
      caption: 'Storefront',
    },
    {
      url: 'https://horizons-cdn.hostinger.com/87663409-ac2e-4d6a-a1a8-c6a8677dc2f0/7d155a4e73538f95e4867ab71298443c.jpg',
      alt: 'Tandoori Kebab',
      caption: 'Tandoori Kebab',
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white border-t border-gray-200 relative overflow-hidden">
      {/* Subtle background gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 tracking-tight">
            Visual Treats
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A glimpse into our delicious offerings and elegant presentation.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group flex flex-col bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container with Glassmorphism Overlay */}
              <div className="relative overflow-hidden aspect-[4/3] border-b-2 border-black bg-gray-100">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Glassmorphism Hover Overlay */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
                
                {/* Inner Shadow for depth */}
                <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] pointer-events-none"></div>
              </div>
              
              {/* Caption Area */}
              <div className="p-5 bg-gradient-to-b from-white to-gray-50 flex-grow flex items-center justify-center">
                <h3 className="text-black font-bold text-sm md:text-base uppercase tracking-widest text-center">
                  {image.caption}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
