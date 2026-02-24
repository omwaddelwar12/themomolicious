
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Food Blogger',
      rating: 5,
      quote: 'The best momos I\'ve ever had! Fresh, hygienic, and absolutely delicious. The tandoori momos are my absolute favorite. A must-visit place!',
      image: 'https://images.unsplash.com/photo-1576665597755-b21c3f4c1c54',
    },
    {
      name: 'Priya Sharma',
      role: 'Regular Customer',
      rating: 5,
      quote: 'Amazing food at such affordable prices! The quality is top-notch and the service is always quick. Their peri-peri fries are highly recommended!',
      image: 'https://images.unsplash.com/photo-1572008317599-4ba506b686d3',
    },
    {
      name: 'Amit Patel',
      role: 'Local Guide',
      rating: 5,
      quote: 'THE MOMO-LICIOUS has become my go-to place for street food. Everything is so fresh and tasty. Love their crispy fried momos and green chutney!',
      image: 'https://images.unsplash.com/photo-1682862264637-498cdbe8e4a4',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 tracking-tight">
            Loved By Everyone
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Read what our amazing customers have to say about their experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white border border-gray-200 p-8 flex flex-col relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-200" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-black text-black" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-gray-700 text-base leading-relaxed italic mb-8 flex-grow">
                "{testimonial.quote}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200 grayscale"
                />
                <div>
                  <h4 className="text-black font-bold text-sm uppercase tracking-wider">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
