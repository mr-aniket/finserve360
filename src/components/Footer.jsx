import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { Link as ScrollLink, animateScroll } from 'react-scroll';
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
    animateScroll.scrollToTop({ smooth: true, duration: 500 });
  };

  // const handleNewsletterSubmit = (e) => {
  //   e.preventDefault();
  //   alert('Newsletter subscribed!');
  // };
// start #0c2722 end #0d0d73
  return (
    <footer className="bg-gradient-to-b from-[#0c2722] to-[#0d0d73] text-white py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          // ref={ref}
          initial="hidden"
          whileInView="visible"
          // viewport={{ once: true, amount: 0.1 }}
          // animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants} className="flex flex-col items-start">
            <img src={logo} alt="Finserve360 Logo" className="h-12 mb-4" />
            <p className="text-2xl font-bold leading-relaxed mb-6">
              Unlocking hidden profits, powering business growth.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="p-3 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <FaFacebookF size={20} />
              </motion.a>
              <motion.a
                href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="p-3 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a
                href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="p-3 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <FaLinkedinIn size={20} />
              </motion.a>
              <motion.a
                href="https://x.com" target="_blank" rel="noopener noreferrer"
                className="p-3 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              >
                <FaXTwitter size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold text-finserve-light-blue mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <ScrollLink
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </ScrollLink>
                </motion.li>
              ))}
              <motion.li variants={itemVariants}>
                <ScrollLink
                  to="contact-form"
                  smooth={true}
                  duration={500}
                  className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300 cursor-pointer"
                >
                  Contact
                </ScrollLink>
              </motion.li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold text-finserve-light-blue mb-6">Services</h3>
            <ul className="space-y-3">
              <motion.li variants={itemVariants}>
                <a href="#" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">Shipping & Logistics</a>
              </motion.li>
              <motion.li variants={itemVariants}>
                <a href="#" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">Payroll Tax Savings</a>
              </motion.li>
              <motion.li variants={itemVariants}>
                <a href="#" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">Merchant Processing</a>
              </motion.li>
              <motion.li variants={itemVariants}>
                <a href="#" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">Consumer Financing</a>
              </motion.li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold text-finserve-light-blue mb-6">Contact</h3>
            <ul className="space-y-4">
              <motion.li variants={itemVariants} className="flex items-center gap-3">
                <MapPin size={20} className="text-finserve-light-blue" />
                <span className="text-white text-opacity-75">Salt Lake City, Utah</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center gap-3">
                <Phone size={20} className="text-finserve-light-blue" />
                <a href="tel:+1234567891" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">+ 1234567891</a>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center gap-3">
                <AtSign size={20} className="text-finserve-light-blue" />
                <a href="mailto:info@finserve360.com" className="text-white text-opacity-75 hover:text-finserve-light-blue transition-colors duration-300">info@finserve360.com</a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Newsletter Subscription */}
        {/* <motion.div
          variants={itemVariants}
          className="mb-16 p-8 bg-white bg-opacity-5 rounded-xl shadow-inner flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <h3 className="text-2xl font-bold text-white">Stay Updated with Our Newsletter</h3>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-5 py-3 rounded-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white placeholder-white placeholder-opacity-75 focus:outline-none focus:ring-2 focus:ring-finserve-light-blue"
              required
            />
            <motion.button
              type="submit"
              className="px-6 py-3 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white font-semibold rounded-full shadow-md hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div> */}

        {/* Copyright and Legal Links */}
        <motion.div variants={itemVariants} className="border-t border-white border-opacity-20 pt-8 text-center md:text-left">
          <p className="text-white text-opacity-75 text-sm md:text-base">
            © 2025 FinServe360. All Rights Reserved. |{' '}
            <a href="#" className="hover:text-finserve-light-blue transition-colors duration-300">Privacy Policy</a> |{' '}
            <a href="#" className="hover:text-finserve-light-blue transition-colors duration-300">Terms of Service</a>
          </p>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.button
          className="fixed bottom-8 right-8 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white p-4 rounded-full shadow-lg hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300 z-50"
          onClick={handleBackToTop}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaArrowUp size={24} />
        </motion.button>
      )}
    </footer>
  );
};

export default Footer;
