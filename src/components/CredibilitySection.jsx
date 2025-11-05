import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { DollarSign, Hourglass, Globe, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: DollarSign,
    value: '$35M+',
    description: 'Recovered for businesses to date',
  },
  {
    icon: Hourglass,
    value: '60+ Years',
    description: 'Combined industry experience',
  },
  {
    icon: TrendingUp,
    value: '15-45%',
    description: 'Average Shipping Savings',
  },
  {
    icon: Globe,
    value: 'Clients Nationwide',
    description: 'With global expansion underway',
  },
];

const CredibilitySection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };
  
  return (
    <section id="testimonials" className="mask-[radial-gradient(ellipse_at_center,black_60%,transparent_100%)]  bg-blue-50 bg-[linear-gradient(to_right,#dbebf9_1px,transparent_1px),linear-gradient(to_bottom,#dbebf9_1px,transparent_1px)] bg-[size:64px_64px] px-[5%] py-16 md:py-24 relative overflow-hidden">
      <div className="">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.span variants={itemVariants} className="inline-block bg-finserve-light-blue bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-finserve-blue mb-4">
              Credibility
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              The Proof Is <span className="font-instrument-serif italic font-normal">in</span> Our Results
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-100 bg-opacity-70 border-8 border-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative w-20 h-20 flex items-center justify-center mb-4">
                  <div className="absolute inset-0 border-2 border-blue-600 border-opacity-30 animate-pulse-slow"></div>
                  <div className="p-4 bg-blue-400 bg-opacity-60 border-2 border-blue-400 rounded-3xl shadow-md">
                    <stat.icon size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#154777] to-[#59d6c4] mb-2">
                  {stat.value}
                </h3>
                <p className="text-base md:text-lg font-medium text-finserve-text-dark text-opacity-70">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="text-lg md:text-xl font-medium text-finserve-text-dark text-center max-w-4xl mx-auto"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={itemVariants}
          >
            Our results speak louder than claims — and every dollar we recover strengthens the companies we serve. Backed by innovative partners and measurable outcomes, FinServe360 continues to redefine what financial clarity means for modern businesses.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default CredibilitySection;
