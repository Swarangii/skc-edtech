import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // Drastic Animation Variants
  const slideFromLeft = {
    hidden: { opacity: 0, x: -150, scale: 0.9, rotate: -5 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 } 
    }
  };

  const slideFromRight = {
    hidden: { opacity: 0, x: 150, scale: 0.9, rotate: 5 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 } 
    }
  };

  const slideUpDrastic = {
    hidden: { opacity: 0, y: 150, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14, duration: 0.6 } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div id="about" className="bg-slate-50 py-24 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- BLOCK 1: Image Left, Text Right (Like "Why people love this?") --- */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          
          {/* Left: Huge Graphic Placeholder */}
          <motion.div 
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="w-full lg:w-1/2"
          >
            <div className="w-full aspect-[4/3] bg-slate-200 rounded-[2rem] shadow-2xl border-8 border-white overflow-hidden relative group">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
                <svg className="w-16 h-16 mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span className="font-bold text-lg">Institute / Booklet Graphic</span>
                <span className="text-sm">Place your 4:3 image here</span>
              </div>
              {/* Overlay hover effect */}
              <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </motion.div>

          {/* Right: Text & Stats */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <motion.h2 variants={slideFromRight} className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Why students love <br/> the Marathon?
            </motion.h2>
            <motion.p variants={slideFromRight} className="text-lg text-slate-600 mb-8 leading-relaxed">
              People love this booklet because it breaks down heavy, complex JEE and NEET concepts into simple, practical models anyone can follow. It offers clear guidance, real-world examples, and a no-fluff approach that builds confidence and helps students take immediate action.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row items-center gap-8 w-full mt-4">
              <motion.button 
                variants={slideFromRight}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wide shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                Learn More About Us →
              </motion.button>
              
              <motion.div variants={slideFromRight} className="text-center sm:text-left">
                <p className="text-4xl font-black text-slate-900 tracking-tighter">50k+</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Students Reached</p>
              </motion.div>
            </div>
          </motion.div>
        </div>


        {/* --- BLOCK 2: Text Left, Image Right (Like "Meet the author") --- */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 mb-32">
          
          {/* Left: Text */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <motion.p variants={slideFromLeft} className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">
              About the Creators
            </motion.p>
            <motion.h2 variants={slideFromLeft} className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Meet the Visionaries <br/> behind SKC
            </motion.h2>
            <motion.p variants={slideFromLeft} className="text-lg text-slate-600 mb-6 leading-relaxed">
              SKC Private Limited turns complex syllabus requirements into clear, actionable steps. Our founders started with a single mission: to ensure that geographic location and financial background never dictate a student's ability to crack the toughest exams in India.
            </motion.p>
          </motion.div>

          {/* Right: Author/Creator Image Placeholder */}
          <motion.div 
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="w-full lg:w-1/2"
          >
            {/* Using a circle/portrait frame to mimic a profile graphic */}
            <div className="w-full max-w-md mx-auto aspect-square bg-slate-200 rounded-full shadow-2xl border-[12px] border-white overflow-hidden relative">
               <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
                <svg className="w-16 h-16 mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                <span className="font-bold text-lg text-center px-4">Founder / Team Photo</span>
              </div>
            </div>
          </motion.div>

        </div>


        {/* --- BLOCK 3: The Dark Mission/Values Section (Bottom of reference) --- */}
        <motion.div 
          variants={slideUpDrastic}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="bg-blue-300 rounded-[2.5rem] p-8 md:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative background blur inside the dark card */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600 rounded-full mix-blend-overlay filter blur-[100px] opacity-40"></div>
          
          <div className="relative z-10 text-black">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-12">
              The values that hold <br className="hidden md:block" /> us true and to account.
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12 mb-16">
              {/* Value 1 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-blue-900 text-2xl">⚡</span>
                  <h3 className="text-xl font-bold">Clear Models</h3>
                </div>
                <p className="text-slate-900 text-sm leading-relaxed">
                  Syllabus simplified into clear steps that show how real rural students can generate top ranks.
                </p>
              </div>

              {/* Value 2 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-blue-900 text-2xl">⭐</span>
                  <h3 className="text-xl font-bold">Value First</h3>
                </div>
                <p className="text-slate-900 text-sm leading-relaxed">
                  Principles focused on delivering massive value first, so your education can grow faster and stronger.
                </p>
              </div>

              {/* Value 3 */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-blue-900 text-2xl">📈</span>
                  <h3 className="text-xl font-bold">Proven Principles</h3>
                </div>
                <p className="text-slate-900 text-sm leading-relaxed">
                  Built from real data and educator experience to give you a booklet that truly works.
                </p>
              </div>
            </div>

            {/* Bottom Yellow/Accent Action Banner */}
            <div className="bg-blue-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between text-amber-100 transform hover:scale-[1.02] transition-transform duration-300">
              <div>
                <h4 className="text-2xl font-extrabold mb-1">Ready for a brighter future?</h4>
                <p className="font-medium opacity-80">Let's get started!</p>
              </div>
              <button className="mt-6 md:mt-0 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                Get Marathon Now
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default About;