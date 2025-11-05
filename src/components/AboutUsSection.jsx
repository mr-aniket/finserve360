import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import founderImage from '../assets/images/founder.png'; // Using one of the provided images

const AboutUsSection = () => {
  const [refStory, inViewStory] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [refFounder, inViewFounder] = useInView({ triggerOnce: true, threshold: 0.1 });

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section id="about-us" className="px-[100px] py-16 md:py-24 bg-finserve-light-gray">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        {/* Quote Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-2xl md:text-3xl font-instrument-serif italic text-finserve-text-dark">
            “Behind every recovered dollar is a story of strategy, trust, and transformation.”
          </p>
        </motion.div>

        {/* Our Story Section */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 mb-24">
          <motion.div
            ref={refStory}
            initial="hidden"
            animate={inViewStory ? 'visible' : 'hidden'}
            variants={textVariants}
            className="lg:w-1/2"
          >
            <span className="inline-block bg-finserve-light-blue bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-finserve-blue mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Built to Help <span className="font-instrument-serif italic font-normal">Businesses Thrive Smarter</span>
            </h2>
            <p className="text-lg font-medium text-finserve-text-dark mb-6">
              FinServe360 was founded on a simple truth — most businesses lose money they don’t even know they’re losing. Hidden inefficiencies in payroll, shipping, and merchant fees quietly eat into profits every single day.
            </p>
            <p className="text-lg font-medium text-finserve-text-dark mb-6">
              With over 60 years of combined experience across finance, logistics, and operational strategy, our founders set out to change that. By combining deep industry knowledge with cutting-edge financial solutions, we’ve built a proven model that finds, fixes, and frees your hidden profits.
            </p>
            <p className="text-lg font-medium text-finserve-text-dark mb-8">
              Today, we partner with clients nationwide — from small business owners to enterprise-level operations — recovering millions through transparent, data-driven strategies that strengthen the bottom line.
            </p>
            <ScrollLink to="profit-recovery-audit" smooth={true} duration={500}>
              <motion.button
                className="px-8 py-4 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white font-semibold rounded-2xl shadow-lg hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Profit Recovery Audit
              </motion.button>
            </ScrollLink>
          </motion.div>
        </div>

        {/* Meet Our Founder Section */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
          <motion.div
            ref={refFounder}
            initial="hidden"
            animate={inViewFounder ? 'visible' : 'hidden'}
            variants={imageVariants}
            className="lg:w-1/2 order-2 lg:order-1"
          >
            <img
              src={founderImage}
              alt="Finserve360 Founder"
              className="w-full h-auto aspect-square object-cover rounded-3xl shadow-xl"
            />
          </motion.div>
          <motion.div
            initial="hidden"
            animate={inViewFounder ? 'visible' : 'hidden'}
            variants={textVariants}
            className="lg:w-1/2 order-1 lg:order-2"
          >
            <span className="inline-block bg-finserve-light-blue bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-finserve-blue mb-4">
              Meet Our Founder
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Meet Our Founder
            </h2>
            <p className="text-lg font-medium text-finserve-text-dark mb-6">
              Colin Smith founded FinServe360 with a mission to expose what many businesses can’t see — the hidden costs that silently erode their profits. With over two decades of experience in finance, merchant services, and logistics, Colin realized traditional audits often missed the invisible inefficiencies.
            </p>
            <p className="text-lg font-medium text-finserve-text-dark mb-8">
              Driven by transparency, integrity, and results, he built FinServe360 to not just consult, but deliver — ensuring every client recovers every dollar they deserve.
            </p>
            <ScrollLink to="profit-recovery-audit" smooth={true} duration={500}>
              <motion.button
                className="px-8 py-4 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] text-white font-semibold rounded-2xl shadow-lg hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Profit Recovery Audit
              </motion.button>
            </ScrollLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
