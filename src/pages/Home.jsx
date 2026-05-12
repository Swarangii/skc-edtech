import React from 'react';
import { motion } from 'framer-motion';
import Journey from '../components/Journey'; // Adjust the import path as needed

const Home = () => {
  // Animation variants for reusability
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">


      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="lg:w-1/2 text-center lg:text-left z-10"
        >
          <motion.div variants={fadeUp} className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm border border-blue-200">
            Target JEE | NEET | JEE Adv 2026
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            Crack Exams From <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
              Anywhere.
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
            Premium education shouldn't be limited by geography. Get the <strong>Marathon Booklet</strong> — the ultimate, affordable preparation guide designed specifically for rural champions aiming for top engineering and medical colleges.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(37, 99, 235, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              Buy Marathon Now 
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </motion.button>
            <motion.a 
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-700 border border-slate-300 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero Graphic / Product Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="lg:w-1/2 mt-16 lg:mt-0 flex justify-center relative"
        >
          {/* Decorative background blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          
          {/* Booklet Mockup Card */}
          <div className="relative bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-sm w-full z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="h-64 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-2xl flex flex-col items-center justify-center text-white p-6 mb-6 shadow-inner">
              <span className="uppercase tracking-widest text-xs font-bold opacity-80 mb-2">Edition 2026</span>
              <h3 className="text-4xl font-black text-center mb-2">MARATHON</h3>
              <p className="text-sm text-center opacity-90">JEE • NEET • ADVANCED</p>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm text-slate-500 font-medium">Complete Syllabus</p>
                <p className="text-2xl font-bold text-slate-900">₹299 <span className="text-sm line-through text-slate-400 font-normal">₹999</span></p>
              </div>
              <div className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                70% OFF
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust & Aim Section */}
      <section id="aim" className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-slate-900 mb-4">Empowering Rural Talent</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-600 text-lg">
              Our aim at SKC Private Limited is simple: bridge the gap between rural students and top-tier competitive exam preparation. The Marathon booklet is crafted by experts to be self-sufficient, easy to understand, and highly affordable.
            </motion.p>
          </motion.div>
        </div>
      </section>
      
      <Journey />

    </div>
  );
};

export default Home;