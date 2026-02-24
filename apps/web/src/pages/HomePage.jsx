
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Hero from '@/components/Hero.jsx';
import About from '@/components/About.jsx';
import Menu from '@/components/Menu.jsx';
import WhyChooseUs from '@/components/WhyChooseUs.jsx';
import Testimonials from '@/components/Testimonials.jsx';
import Gallery from '@/components/Gallery.jsx';
import FranchiseSection from '@/components/FranchiseSection.jsx';
import Contact from '@/components/Contact.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>THE MOMO LICIOUS - Hygienic, Affordable & Delicious Street Food</title>
        <meta
          name="description"
          content="THE MOMO LICIOUS serves authentic momos, pizza, sandwiches, fries, and rolls. Hygienic, affordable, and delicious street-style food made with love. Order now!"
        />
      </Helmet>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-red-500 selection:text-white">
        <Header />
        <main>
          <Hero />
          <About />
          <Menu />
          <WhyChooseUs />
          <Testimonials />
          <Gallery />
          <FranchiseSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
