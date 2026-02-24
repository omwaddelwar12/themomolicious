
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, DollarSign } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { useToast } from '@/components/ui/use-toast';

const FranchiseSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Growing Brand',
      description: 'Join a rapidly expanding food franchise',
    },
    {
      icon: Users,
      title: 'Full Support',
      description: 'Complete training and operational support',
    },
    {
      icon: Award,
      title: 'Proven Model',
      description: 'Tested and successful business model',
    },
    {
      icon: DollarSign,
      title: 'Low Investment',
      description: 'Affordable franchise opportunities',
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await pb.collection('franchise_inquiries').create(formData, { $autoCancel: false });
      
      toast({
        title: '✅ Inquiry Submitted!',
        description: 'Thank you for your interest! We will contact you soon.',
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        city: '',
        message: '',
      });
    } catch (error) {
      toast({
        title: '❌ Submission Failed',
        description: error.message || 'Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="franchise" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 tracking-tight">
            Grow With Us
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join our successful franchise network and be part of India's fastest-growing street food brand. 
            We offer comprehensive support, proven systems, and a profitable business model.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white border border-gray-200 p-6 text-center hover:border-black transition-colors duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 border border-gray-200 bg-gray-50 flex items-center justify-center">
                <benefit.icon className="w-5 h-5 text-black" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-black mb-2">{benefit.title}</h3>
              <p className="text-gray-500 text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Franchise Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white border border-gray-200 p-8 md:p-12 shadow-sm">
            <h3 className="text-2xl font-bold text-black mb-8 text-center uppercase tracking-widest">
              Franchise Inquiry
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-black font-bold text-sm uppercase tracking-wider mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 focus:border-black focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-black font-bold text-sm uppercase tracking-wider mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 focus:border-black focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-black font-bold text-sm uppercase tracking-wider mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 focus:border-black focus:outline-none transition-colors"
                    placeholder="+91 1234567890"
                  />
                </div>
                <div>
                  <label className="block text-black font-bold text-sm uppercase tracking-wider mb-2">City/Location *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 focus:border-black focus:outline-none transition-colors"
                    placeholder="Your city"
                  />
                </div>
              </div>

              <div>
                <label className="block text-black font-bold text-sm uppercase tracking-wider mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 text-black border border-gray-300 focus:border-black focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your franchise interest..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white font-bold text-sm uppercase tracking-widest py-4 hover:bg-gray-800 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FranchiseSection;
