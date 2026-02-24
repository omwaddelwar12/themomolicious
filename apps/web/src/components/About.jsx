
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, DollarSign, Heart } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: 'Hygienic',
      description: 'Prepared in clean, sanitized kitchens with fresh ingredients',
    },
    {
      icon: DollarSign,
      title: 'Affordable',
      description: 'Delicious street food at prices that won\'t break the bank',
    },
    {
      icon: Heart,
      title: 'Authentic',
      description: 'Traditional recipes with a modern twist, made with love',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 tracking-tight">
            About THE MOMO-LICIOUS
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Welcome to THE MOMO-LICIOUS, where we bring you the most delicious and hygienic street-style food! 
            Our passion is serving authentic momos, pizzas, sandwiches, and more at affordable prices. 
            Every dish is prepared with love, using fresh ingredients in clean kitchens, ensuring quality you can taste.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 p-10 text-center shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 border border-black flex items-center justify-center bg-gray-50">
                <highlight.icon className="w-8 h-8 text-black" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-black mb-4">
                {highlight.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
