import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';

const CallToActionSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section id="contact-form" className="px-[100px] py-16 md:py-24 bg-finserve-light-gray">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <span className="inline-block bg-finserve-light-blue bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-finserve-blue mb-4">
            Ready to Unlock Hidden Profits?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-finserve-text-dark mb-4">
            Launch Your Profit Recovery Audit <span className="font-instrument-serif italic font-normal">Today</span>
          </h2>
          <p className="text-lg md:text-xl font-medium text-finserve-text-dark mb-2">
            In just <span className="font-semibold">14 days</span>, we’ll uncover <span className="font-semibold">3x–5x your audit fee in savings</span> — or give you a <span className="font-semibold">100% refund.</span>
          </p>
          <p className="text-lg md:text-xl font-semibold text-finserve-text-dark mb-8">
            No risk, only upside.
          </p>
          <motion.button
            onClick={() => alert('Schedule My Profit Recovery Audit clicked!')}
            className="px-8 py-4 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white font-semibold rounded-2xl shadow-lg hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300 mb-4"
            whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule My Profit Recovery Audit
          </motion.button>
          <p className="text-base md:text-lg font-medium text-finserve-text-dark">
            Have questions?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Let's Talk clicked!"); }} className="font-bold underline hover:text-finserve-blue transition-colors duration-300">
              Let’s Talk
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToActionSection;
