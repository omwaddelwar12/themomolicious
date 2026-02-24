
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Background Image with White Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1664985719764-5138cf226513)' }}
        />
        <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-pattern-dots opacity-50"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 container mx-auto px-4 text-center flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-black bg-white mb-4"
          >
            <span className="text-sm font-bold text-black uppercase tracking-widest">A Unit of High on Food</span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-black">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="block"
            >
              CRAVING
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="block mt-2"
            >
              MOMOS?
            </motion.span>
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl md:text-2xl font-medium text-gray-700 max-w-2xl mx-auto leading-relaxed"
          >
            Experience the perfect blend of <span className="text-black font-bold">Hygiene</span>, <span className="text-black font-bold">Affordability</span>, and <span className="text-black font-bold">Authentic Taste</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
          >
            <a
              href="#menu"
              onClick={(e) => scrollToSection(e, '#menu')}
              className="px-10 py-4 bg-black text-white font-bold text-lg uppercase tracking-widest hover:bg-gray-800 transition-colors duration-300 border border-black"
            >
              Explore Menu
            </a>
            
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="px-10 py-4 bg-white text-black font-bold text-lg uppercase tracking-widest border border-black hover:bg-gray-50 transition-colors duration-300"
            >
              Order Now
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer"
        onClick={(e) => scrollToSection(e, '#about')}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-black hover:text-gray-600 transition-colors"
        >
          <span className="text-xs font-bold tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
