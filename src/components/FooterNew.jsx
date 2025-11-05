import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
// import { Link as ScrollLink } from 'react-scroll';
import { animateScroll as scroll } from 'react-scroll';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaArrowUp } from 'react-icons/fa6';
import { MapPin, Phone, AtSign } from 'lucide-react';
import logo from '../assets/icons/logo.png'; 

const navLinks = [
  { name: 'About', to: 'about-us' },
  { name: 'Profit Recovery Audit', to: 'profit-recovery-audit' },
  { name: 'Services', to: 'services' },
  { name: 'Testimonials', to: 'testimonials' },
  { name: 'Articles', to: 'articles' },
];

const Footer = () => {
  // const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [showBackToTop, setShowBackToTop] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    scroll.scrollToTop({ smooth: true, duration: 500 });
  };

  // const handleNewsletterSubmit = (e) => {
  //   e.preventDefault();
  //   alert('Newsletter subscribed!');
  // };
  return (
  <footer className="bg-gradient-to-b from-[#0c2722] to-[#0d0d73] text-white py-16 md:py-24 relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
      >
        {/* Logo & Info */}
        <motion.div variants={itemVariants}>
          <img src={logo} alt="Logo" className="h-12 mb-4" />
          <p className="text-sm text-gray-300">Empowering businesses through innovative financial solutions.</p>
        </motion.div>

        {/* Navigation Links */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <scroll
                  to={link.to}
                  smooth={true}
                  duration={500}
                  className="cursor-pointer hover:text-teal-400 transition-colors"
                >
                  {link.name}
                </scroll>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center"><MapPin className="mr-2" size={16} /> New York, USA</li>
            <li className="flex items-center"><Phone className="mr-2" size={16} /> +1 (555) 123-4567</li>
            <li className="flex items-center"><AtSign className="mr-2" size={16} /> info@example.com</li>
          </ul>
        </motion.div>

        {/* Newsletter */}
        {/* <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
          <p className="text-sm text-gray-300 mb-4">Get the latest updates and insights.</p>
          <form onSubmit={handleNewsletterSubmit} className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 w-full rounded-l bg-gray-800 text-white focus:outline-none"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-r transition-colors"
            >
              Go
            </button>
          </form>
        </motion.div> */}
      </motion.div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleBackToTop}
          className="absolute bottom-8 right-8 p-3 bg-teal-600 text-white rounded-full shadow-lg hover:bg-teal-700 transition-all"
        >
          <FaArrowUp />
        </motion.button>
      )}
    </div>
  </footer>
);   
};

export default Footer;
