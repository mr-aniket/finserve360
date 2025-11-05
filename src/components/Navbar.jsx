import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/icons/logo.png'; // Ensure this path is correct

const navLinks = [
  { name: 'About', to: 'about-us' },
  { name: 'Profit Recovery Audit', to: 'profit-recovery-audit' },
  { name: 'Services', to: 'services' },
  { name: 'Testimonials', to: 'testimonials' },
  { name: 'Articles', to: 'articles' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const linkVariants = {
    hover: { scale: 1.05, color: '#6BA8EF' },
    tap: { scale: 0.95 },
  };

  return (
    <motion.nav
      className={`fixed w-full px-10 z-40 min-h-16 transition-all duration-300 ${
        scrolled ? 'bg-[#0c2722] shadow-lg py-3' : 'bg-transparent py-5'
      }`}
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <ScrollLink to="hero" smooth={true} duration={500} className="cursor-pointer">
          <img src={logo} alt="Finserve360 Logo" className="w-full h-10 md:h-12" />
        </ScrollLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              className="text-white text-lg font-medium cursor-pointer hover:text-finserve-light-blue transition-colors duration-300"
            >
              <motion.span variants={linkVariants} whileHover="hover" whileTap="tap">
                {link.name}
              </motion.span>
            </ScrollLink>
          ))}
        </div>

        <motion.button
          onClick={() => alert('Book a Call clicked!')}
          className="hidden md:block px-6 py-3 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white font-semibold rounded-xl shadow-lg hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300"
          whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
          whileTap={{ scale: 0.95 }}
        >
          Book a Call
        </motion.button>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-finserve-blue py-4 px-4"
        >
          <div className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                onClick={toggleMenu}
                className="text-white text-lg font-medium cursor-pointer hover:text-finserve-light-blue transition-colors duration-300 w-full text-center py-2"
              >
                {link.name}
              </ScrollLink>
            ))}
            <motion.button
              onClick={() => { alert('Book a Call clicked!'); toggleMenu(); }}
              className="px-6 py-3 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] text-white font-semibold rounded-2xl shadow-lg hover:bg-finserve-blue transition-all duration-300 w-full"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              Book a Call
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
