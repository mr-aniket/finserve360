import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { useInView } from 'framer-motion';
import { ChartArea, PresentationIcon, Puzzle, ShieldCheck } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';

const features = [
  {
    icon: ChartArea,
    title: 'Data-Driven Insight.',
    description: 'We leverage advanced financial analytics to identify inefficiencies others overlook.',
  },
  {
    icon: Puzzle,
    title: 'Proven Process.',
    description: 'Our 4-step audit model uncovers 3x–5x ROI — or your deposit is 100% refunded.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Network.',
    description: 'Partnered with A+ rated carriers and industry-leading providers for complete confidence.',
  },
];

const WhyChooseUsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="px-[50px]">
    <section id="profit-recovery-audit" className="rounded-3xl container bg-[radial-gradient(circle_at_center,#174090,#111878)] py-16 md:py-24 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {/* Background pattern or subtle graphic */}
        <svg className="w-full h-full" fill="none" viewBox="0 0 1440 800">
          <defs>
            <pattern id="pattern-circles" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.span variants={itemVariants} className="inline-block bg-white bg-opacity-10 border-2 border-blue-300 border-opacity-50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-white mb-4">
            What Sets Us Apart
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            What Makes <span className="font-instrument-serif italic font-normal">FinServe360 Different</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg md:text-xl font-medium text-white text-opacity-75 max-w-4xl mx-auto">
            We don’t just consult — we collaborate. Every partnership starts with understanding your unique challenges and ends with measurable results. Our proven process ensures clarity, transparency, and guaranteed ROI at every stage.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center p-6 bg-white bg-opacity-5 rounded-xl shadow-lg backdrop-blur-sm border border-white border-opacity-20 hover:border-finserve-light-blue transition-all duration-300"
            >
              <div className="p-4 bg-finserve-light-blue bg-opacity-20 rounded-2xl mb-4 border border-[#3271ca] border-opacity-100">
                <feature.icon size={32} className="text-finserve-light-blue" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-base md:text-lg text-white text-opacity-75">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={itemVariants}
        >
          <ScrollLink to="contact-form" smooth={true} duration={500}>
            <motion.button
              className="px-8 py-4 bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)] hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] text-white font-semibold rounded-2xl shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              Launch Your Profit Recovery Audit
            </motion.button>
          </ScrollLink>
          <p className="mt-4 text-white text-opacity-75 text-sm md:text-base">Takes less than 2 minutes to start.</p>
        </motion.div>
      </div>
    </section>
    </div>
  );
};

export default WhyChooseUsSection;
