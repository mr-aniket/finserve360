import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/heroImage.png';
import { Link as ScrollLink } from 'react-scroll';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="hero" className="px-[5%] mt-[2%] min-h-screen flex items-center py-20 md:py-0">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col justify-center items-start text-white">
        <motion.div
          className="max-w-8xl w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block bg-white bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-white">
              Founded on Trust & Measurable Results
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            About <span className="font-instrument-serif italic font-normal">Finserve360</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl font-medium mb-8 max-w-xl">
            We help businesses uncover invisible costs, improve operational efficiency, and unlock new profit potential through data-driven financial strategies.
          </motion.p>

          <motion.div variants={itemVariants} className="">
            <img
              src={heroImage}
              alt="Finserve360 Office"
              className="w-full h-64 md:h-96 object-cover rounded-3xl shadow-xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
