
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Wallet, Flame, Clock, HeartHandshake } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: ShieldCheck,
      title: '100% Hygienic',
      description: 'Prepared in ultra-clean, sanitized kitchens using the freshest, high-quality ingredients daily.',
    },
    {
      icon: Wallet,
      title: 'Pocket Friendly',
      description: 'Premium taste and generous portions at prices that make everyone smile.',
    },
    {
      icon: Flame,
      title: 'Authentic Flavors',
      description: 'Secret traditional recipes passed down through generations, perfected for the modern palate.',
    },
    {
      icon: Clock,
      title: 'Lightning Fast',
      description: 'Quick service and rapid delivery ensuring your food reaches you piping hot.',
    },
    {
      icon: HeartHandshake,
      title: 'Made with Love',
      description: 'Every single dumpling is hand-folded with care, passion, and dedication by our expert chefs.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 tracking-tight">
            Why We Are Different
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We don't just serve food; we serve an experience. Here's why thousands of food lovers choose us every day.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="bg-white border border-gray-200 p-8 hover:border-black transition-colors duration-300 group"
            >
              <div className="w-14 h-14 border border-gray-200 bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:border-black transition-colors duration-300">
                <reason.icon className="w-6 h-6 text-black group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
