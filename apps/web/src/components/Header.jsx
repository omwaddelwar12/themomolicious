import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo.jsx';
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [{
    name: 'Home',
    href: '#home'
  }, {
    name: 'About',
    href: '#about'
  }, {
    name: 'Menu',
    href: '#menu'
  }, {
    name: 'Why Choose Us',
    href: '#why-choose-us'
  }, {
    name: 'Testimonials',
    href: '#testimonials'
  }, {
    name: 'Gallery',
    href: '#gallery'
  }, {
    name: 'Franchise',
    href: '#franchise'
  }, {
    name: 'Contact',
    href: '#contact'
  }];
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm py-2' : 'bg-white py-4 border-b border-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <Logo size={isScrolled ? 'sm' : 'md'} className="transition-all duration-300" />
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} className="hidden sm:block text-xl font-black tracking-tight text-black">
              THE MOMO-LICIOUS
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link, index) => <motion.a key={link.name} href={link.href} onClick={e => scrollToSection(e, link.href)} initial={{
            opacity: 0,
            y: -10
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.05
          }} className="text-black font-semibold text-sm uppercase tracking-wider hover:text-gray-500 transition-colors duration-300 relative group">
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </motion.a>)}
          </nav>

          {/* CTA Button */}
          <motion.a href="#contact" onClick={e => scrollToSection(e, '#contact')} initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} className="hidden lg:block px-8 py-3 bg-black text-white font-bold uppercase tracking-wide rounded-none hover:bg-gray-800 transition-all duration-300 border border-black"></motion.a>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-black p-2 hover:text-gray-600 transition-colors">
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: '100vh'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="lg:hidden fixed top-[72px] left-0 right-0 bg-white border-t border-gray-200 overflow-y-auto z-40">
            <nav className="container mx-auto px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link, i) => <motion.a key={link.name} href={link.href} onClick={e => scrollToSection(e, link.href)} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: i * 0.05
          }} className="text-black font-bold text-2xl uppercase tracking-wide hover:text-gray-500 transition-colors duration-300 border-b border-gray-100 pb-4">
                  {link.name}
                </motion.a>)}
              <motion.a href="#contact" onClick={e => scrollToSection(e, '#contact')} initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.4
          }} className="mt-4 px-8 py-4 bg-black text-white font-bold text-xl uppercase tracking-wide text-center">
                Order Now
              </motion.a>
            </nav>
          </motion.div>}
      </AnimatePresence>
    </header>;
};
export default Header;