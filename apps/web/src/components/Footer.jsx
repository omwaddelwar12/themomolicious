import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import HexagonalLogo from './HexagonalLogo.jsx';
const Footer = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  const quickLinks = [{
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
  const socialLinks = [{
    icon: Facebook,
    href: '#',
    label: 'Facebook'
  }, {
    icon: Instagram,
    href: '#',
    label: 'Instagram'
  }, {
    icon: Twitter,
    href: '#',
    label: 'Twitter'
  }, {
    icon: Youtube,
    href: '#',
    label: 'YouTube'
  }];
  return <footer className="bg-[#1A1A1A] text-white border-t border-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white rounded-sm p-1">
                <HexagonalLogo size="sm" className="text-black" />
              </div>
              <div className="text-xl font-black tracking-tight">
                THE MOMO-LICIOUS
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Serving delicious, hygienic, and affordable street-style food with love. A unit of High on Food.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(social => <a key={social.label} href={social.href} aria-label={social.label} className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300">
                  <social.icon className="w-4 h-4" />
                </a>)}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.slice(0, 4).map(link => <li key={link.name}>
                  <a href={link.href} onClick={e => scrollToSection(e, link.href)} className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">More</h3>
            <ul className="space-y-3">
              {quickLinks.slice(4).map(link => <li key={link.name}>
                  <a href={link.href} onClick={e => scrollToSection(e, link.href)} className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-white flex-shrink-0 mt-0.5" />
                <span>opp darga , nagpur road , chandrapur - 442401</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-white flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-white flex-shrink-0" />
                <span>hello@themomolicious.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()}{' '}
            <span className="text-white font-bold">THE MOMO-LICIOUS</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;