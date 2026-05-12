import React from 'react';
import { motion } from 'framer-motion';

// You can place this right below your Hero section in Home.jsx
const Journey = () => {
  // Animation Variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, type: "spring", bounce: 0.4 } }
  };

  const lineVariant = {
    hidden: { height: 0 },
    visible: { height: "100%", transition: { duration: 1.5, ease: "easeInOut" } }
  };

  const featureCards = [
    { title: "To-The-Point Theory", desc: "No fluff. Just the exact concepts you need to solve JEE/NEET questions." },
    { title: "PYQ Integration", desc: "Chapter-wise previous year questions woven directly into the learning flow." },
    { title: "Pocket Friendly", desc: "Priced for rural champions. Premium content without the massive price tag." },
  ];

  return (
    <div className="bg-slate-50 py-24 font-sans overflow-hidden">
      
      {/* --- SECTION 1: ANIMATED FEATURE CARDS --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Why Choose Marathon?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Everything you need to crack the toughest exams, packed into one highly optimized booklet.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {featureCards.map((card, index) => (
            <motion.div 
              key={index}
              variants={cardVariant}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-blue-200 transition-colors relative group overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* 🎨 GRAPHIC PLACEHOLDER: 3D Icons or Flat Vectors (Approx 64x64px) */}
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-200 border-dashed">
                  <span className="text-xs font-bold text-center p-1">Drop Icon Here</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                <p className="text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- SECTION 2: THE SUCCESS JOURNEY --- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900">Your Path to the IITs & AIIMS</h2>
        </div>

        <div className="relative">
          {/* Central Animated Connecting Line (Visible on Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 rounded-full">
            <motion.div 
              variants={lineVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-200px" }}
              className="w-full bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full origin-top"
            />
          </div>

          {/* STEP 1: Studying Component */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: "spring" }}
            className="flex flex-col md:flex-row items-center justify-between mb-24 relative"
          >
            {/* 🎨 GRAPHIC PLACEHOLDER: Student Studying */}
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12 flex justify-end">
              <div className="w-full max-w-sm aspect-square bg-slate-200 rounded-3xl border-4 border-dashed border-slate-300 flex items-center justify-center shadow-inner relative">
                <span className="text-slate-500 font-semibold text-center px-4">
                  [Place Study Graphic Here] <br/> <span className="text-sm font-normal">Transparent PNG / Vector of a focused student</span>
                </span>
                {/* Decorative Node on the timeline */}
                <div className="hidden md:block absolute top-1/2 -right-[34px] w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-md z-10 translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>
            
            <div className="md:w-1/2 md:pl-12 text-center md:text-left">
              <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-100 text-blue-700 font-bold text-sm tracking-wide">PHASE 1</div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">The Grind with Marathon</h3>
              <p className="text-lg text-slate-600">You put in the hours. Our booklet provides the exact roadmap. No distractions, just high-yield concepts designed for maximum retention in minimal time.</p>
            </div>
          </motion.div>

          {/* STEP 2: Securing Rank Component */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: "spring", delay: 0.3 }}
            className="flex flex-col md:flex-row-reverse items-center justify-between relative"
          >
            {/* 🎨 GRAPHIC PLACEHOLDER: Student Celebrating / Rank */}
            <div className="md:w-1/2 mb-8 md:mb-0 md:pl-12 flex justify-start">
              <div className="w-full max-w-sm aspect-square bg-emerald-50 rounded-3xl border-4 border-dashed border-emerald-200 flex items-center justify-center shadow-inner relative">
                <span className="text-emerald-700 font-semibold text-center px-4">
                  [Place Success Graphic Here] <br/> <span className="text-sm font-normal">Trophy, Rank Badge, or Celebrating Student</span>
                </span>
                {/* Decorative Node on the timeline */}
                <div className="hidden md:block absolute top-1/2 -left-[34px] w-6 h-6 bg-emerald-500 rounded-full border-4 border-white shadow-md z-10 -translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>

            <div className="md:w-1/2 md:pr-12 text-center md:text-right">
              <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm tracking-wide">PHASE 2</div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Securing the Dream Rank</h3>
              <p className="text-lg text-slate-600">The hard work pays off. Join thousands of rural students who have broken barriers and secured top ranks in JEE and NEET using our materials.</p>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20"
              >
                Start Your Journey Today
              </motion.button>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Journey;