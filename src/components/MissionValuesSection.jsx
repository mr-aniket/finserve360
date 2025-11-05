import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { CheckCircle, CircleDot, CircleDotIcon, Dot } from 'lucide-react';

const values = [
  {
    title: 'Integrity First',
    description: 'We operate with full transparency and ethics in every transaction.',
  },
  {
    title: 'Client-Centric Approach',
    description: 'Your success is our benchmark for excellence.',
  },
  {
    title: 'Data with Purpose',
    description: 'Every recommendation is backed by analysis, not assumptions.',
  },
  {
    title: 'Continuous Innovation',
    description: 'We evolve with financial technology to deliver smarter solutions.',
  },
];

const MissionValuesSection = () => {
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
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const itemVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="mission-values" className="mask-[radial-gradient(ellipse_at_center,black_60%,transparent_100%)]  bg-blue-50 bg-[linear-gradient(to_right,#dbebf9_1px,transparent_1px),linear-gradient(to_bottom,#dbebf9_1px,transparent_1px)] bg-[size:64px_64px]    px-[14%] py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.span variants={itemVariants} className="inline-block bg-finserve-light-blue bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-finserve-blue mb-4">
            Our Story
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            Our Mission <span className="font-instrument-serif italic font-normal">&</span> Values
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg md:text-xl font-medium text-finserve-text-dark max-w-3xl mx-auto">
            Our mission is simple, to help businesses achieve sustainable growth by eliminating invisible costs and unlocking untapped profits.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-16">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={index % 2 === 0 ? itemVariants : itemVariantsRight}
              className={`flex flex-col ${index % 2 === 0 ? 'lg-items-start' : 'lg-items-end'} text-left`}
            >
              <div className={`flex items-center gap-4 p-6 mb-4 ${index % 2 !== 0 ? 'flex-row-reverse' : '' }`}>
                {/* <div className="p-2 bg-finserve-light-blue bg-opacity-20 rounded-full ">
                </div> */}
                  <CircleDot color="#4794eb" size={44} className="text-finserve-blue" />
                <h3 className="text-xl md:text-2xl font-semibold text-[#61a1e2]">{value.title}</h3>
              </div>
              <div className={`p-6 bg-blue-500 bg-opacity-10 shadow-md backdrop-blur-sm border-2 border-blue-500 border-opacity-50 rounded-xl max-w-md ${index % 2 === 0 ? 'rounded-tl-none' : 'rounded-tr-none'}`}>
                <p className="text-xl font-medium text-finserve-text-dark">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionValuesSection;
