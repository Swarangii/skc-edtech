import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import student from "../../public/assets/student.png"
import studentSit from "../../public/assets/studentSit.png"
import mech from "../../public/assets/mech.png"
import car from "../../public/assets/car.png"
import doctor from "../../public/assets/doctor.png"

const MasterScrollyTelling = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // 1. Tell the browser not to jump to the previous scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // 2. Force the window to the absolute top
    window.scrollTo(0, 0);

    // 3. Cleanup function (returns behavior to normal if user leaves this page)
    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto';
      }
    };
  }, []);

  // 2000vh container for perfectly spaced phases
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // =======================================================================
  // 0. INTRO REVEAL ANIMATIONS (Phases 0 to 0.045)
  // =======================================================================
  
  // Circle spins and scales down to nothing
  const introCircleScale = useTransform(scrollYProgress, [0, 0.015], [1, 0]);
  const introCircleRotate = useTransform(scrollYProgress, [0, 0.015], [0, 360]);
  const introCircleOpacity = useTransform(scrollYProgress, [0, 0.01, 0.015], [1, 1, 0]);

  // Gates slide open horizontally
  const gateLeftX = useTransform(scrollYProgress, [0.015, 0.03], ['0%', '-100%']);
  const gateRightX = useTransform(scrollYProgress, [0.015, 0.03], ['0%', '100%']);
  const gatesOpacity = useTransform(scrollYProgress, [0.03, 0.035], [1, 0]);

  // Student wrapper translates from the exact screen center (25vw offset from left pane center) to original position
  const studentIntroX = useTransform(scrollYProgress, [0.03, 0.045], ['25vw', '0vw']);


  // =======================================================================
  // 1. TEXT BLOCK ANIMATIONS (15 Phases)
  // =======================================================================
  
  // Phase 1: Adjusted to sync with the student sliding left
  const text1Opacity = useTransform(scrollYProgress, [0, 0.03, 0.045, 0.06, 1], [0, 0, 1, 0, 0]);
  const text1Y = useTransform(scrollYProgress, [0.03, 0.045, 0.06], ['50px', '0px', '-50px']);

  const text2Opacity = useTransform(scrollYProgress, [0, 0.05, 0.08, 0.11, 0.13, 1], [0, 0, 1, 1, 0, 0]);
  const text2Y = useTransform(scrollYProgress, [0.06, 0.08, 0.11, 0.13], ['50px', '0px', '0px', '-50px']);

  const text3Opacity = useTransform(scrollYProgress, [0, 0.12, 0.15, 0.18, 0.20, 1], [0, 0, 1, 1, 0, 0]);
  const text3Y = useTransform(scrollYProgress, [0.13, 0.15, 0.18, 0.20], ['50px', '0px', '0px', '-50px']);

  const text4Opacity = useTransform(scrollYProgress, [0, 0.19, 0.22, 0.25, 0.26, 1], [0, 0, 1, 1, 0, 0]);
  const text4Y = useTransform(scrollYProgress, [0.20, 0.22, 0.25, 0.26], ['50px', '0px', '0px', '-50px']);

  const text5Opacity = useTransform(scrollYProgress, [0, 0.25, 0.28, 0.31, 0.33, 1], [0, 0, 1, 1, 0, 0]);
  const text5Y = useTransform(scrollYProgress, [0.26, 0.28, 0.31, 0.33], ['50px', '0px', '0px', '-50px']);

  // Phase 6-8: Character Avatars (Engineer, Surgeon, Mech)
  const text6Opacity = useTransform(scrollYProgress, [0, 0.32, 0.35, 0.38, 0.40, 1], [0, 0, 1, 1, 0, 0]);
  const text6Y = useTransform(scrollYProgress, [0.33, 0.35, 0.38, 0.40], ['50px', '0px', '0px', '-50px']);

  const text7Opacity = useTransform(scrollYProgress, [0, 0.39, 0.42, 0.45, 0.46, 1], [0, 0, 1, 1, 0, 0]);
  const text7Y = useTransform(scrollYProgress, [0.40, 0.42, 0.45, 0.46], ['50px', '0px', '0px', '-50px']);

  const text8Opacity = useTransform(scrollYProgress, [0, 0.45, 0.48, 0.51, 0.53, 1], [0, 0, 1, 1, 0, 0]);
  const text8Y = useTransform(scrollYProgress, [0.46, 0.48, 0.51, 0.53], ['50px', '0px', '0px', '-50px']);

  // Phase 9-14: Epic Data & Vehicles
  const text9Opacity = useTransform(scrollYProgress, [0, 0.52, 0.55, 0.58, 0.60, 1], [0, 0, 1, 1, 0, 0]);
  const text9Y = useTransform(scrollYProgress, [0.53, 0.55, 0.58, 0.60], ['50px', '0px', '0px', '-50px']);

  const text10Opacity = useTransform(scrollYProgress, [0, 0.59, 0.62, 0.65, 0.66, 1], [0, 0, 1, 1, 0, 0]);
  const text10Y = useTransform(scrollYProgress, [0.60, 0.62, 0.65, 0.66], ['50px', '0px', '0px', '-50px']);

  const text11Opacity = useTransform(scrollYProgress, [0, 0.65, 0.68, 0.71, 0.73, 1], [0, 0, 1, 1, 0, 0]);
  const text11Y = useTransform(scrollYProgress, [0.66, 0.68, 0.71, 0.73], ['50px', '0px', '0px', '-50px']);

  const text12Opacity = useTransform(scrollYProgress, [0, 0.72, 0.75, 0.78, 0.80, 1], [0, 0, 1, 1, 0, 0]);
  const text12Y = useTransform(scrollYProgress, [0.73, 0.75, 0.78, 0.80], ['50px', '0px', '0px', '-50px']);

  const text13Opacity = useTransform(scrollYProgress, [0, 0.79, 0.82, 0.85, 0.86, 1], [0, 0, 1, 1, 0, 0]);
  const text13Y = useTransform(scrollYProgress, [0.80, 0.82, 0.85, 0.86], ['50px', '0px', '0px', '-50px']);

  const text14Opacity = useTransform(scrollYProgress, [0, 0.85, 0.88, 0.91, 0.93, 1], [0, 0, 1, 1, 0, 0]);
  const text14Y = useTransform(scrollYProgress, [0.86, 0.88, 0.91, 0.93], ['50px', '0px', '0px', '-50px']);

  // Phase 15: Calendar Final
  const text15Opacity = useTransform(scrollYProgress, [0, 0.92, 0.95, 0.98, 1], [0, 0, 1, 1, 0]);
  const text15Y = useTransform(scrollYProgress, [0.93, 0.95, 0.98, 1], ['50px', '0px', '0px', '-50px']);


  // =======================================================================
  // 2. VISUALS & BACKGROUND ANIMATIONS
  // =======================================================================

  // Phases 1-5: Student & Icons
  const studentPhaseOpacity = useTransform(scrollYProgress, [0, 0.32, 0.34, 1], [1, 1, 0, 0]);
  const studentScale = useTransform(scrollYProgress, [0, 0.33], [1, 1.1]);
  const confusionsOpacity = useTransform(scrollYProgress, [0, 0.12, 0.15, 0.25, 0.27, 1], [0, 0, 1, 1, 0, 0]);
  const confusionsY = useTransform(scrollYProgress, [0.18, 0.25], ['0px', '200px']); 
  const successOpacity = useTransform(scrollYProgress, [0, 0.25, 0.28, 0.32, 0.34, 1], [0, 0, 1, 1, 0, 0]);
  const doctorIconY = useTransform(scrollYProgress, [0.26, 0.33], ['50px', '-20px']);
  const engineerIconY = useTransform(scrollYProgress, [0.26, 0.33], ['80px', '-40px']);

  // Phase 6: Avatar Rocket
  const phase6Opacity = useTransform(scrollYProgress, [0, 0.32, 0.34, 0.39, 0.41, 1], [0, 0, 1, 1, 0, 0]);
  const avatarCloudsY = useTransform(scrollYProgress, [0.33, 0.40], ['100px', '-50px']);
  const avatarRocketY = useTransform(scrollYProgress, [0.33, 0.40], ['150px', '-300px']);

  // Phase 7: Surgeon Light
  const phase7Opacity = useTransform(scrollYProgress, [0, 0.38, 0.41, 0.46, 0.48, 1], [0, 0, 1, 1, 0, 0]);
  const otLightOpacity = useTransform(scrollYProgress, [0, 0.38, 0.41, 0.46, 0.48, 1], [0, 0, 1, 1, 0, 0]);

  // Phase 8: Mech Car
  const phase8Opacity = useTransform(scrollYProgress, [0, 0.45, 0.48, 0.52, 0.54, 1], [0, 0, 1, 1, 0, 0]);
  const carX = useTransform(scrollYProgress, [0.46, 0.53], ['-350px', '0px']);

  // Phase 9: Donut Chart
  const phase9Opacity = useTransform(scrollYProgress, [0, 0.51, 0.54, 0.59, 0.61, 1], [0, 0, 1, 1, 0, 0]);
  const chartDrawProgress = useTransform(scrollYProgress, [0.53, 0.58], [0, 100]);
  const skyBgOpacity = useTransform(scrollYProgress, [0, 0.51, 0.54, 0.65, 0.67, 1], [0, 0, 1, 1, 0, 0]); 

  // Phase 10: Airplane
  const phase10Opacity = useTransform(scrollYProgress, [0, 0.58, 0.61, 0.65, 0.67, 1], [0, 0, 1, 1, 0, 0]);
  const airplaneX = useTransform(scrollYProgress, [0.59, 0.66], ['-150%', '150%']);

  // Phase 11: 8-Icon Grid
  const phase11Opacity = useTransform(scrollYProgress, [0, 0.64, 0.67, 0.72, 0.74, 1], [0, 0, 1, 1, 0, 0]);
  const gridTopRowY = useTransform(scrollYProgress, [0.66, 0.70], ['50px', '0px']);
  const gridBotRowY = useTransform(scrollYProgress, [0.67, 0.71], ['50px', '0px']);

  // Phase 12: Drone City
  const phase12Opacity = useTransform(scrollYProgress, [0, 0.71, 0.74, 0.79, 0.81, 1], [0, 0, 1, 1, 0, 0]);
  const cityParallaxY = useTransform(scrollYProgress, [0.72, 0.80], ['50px', '-50px']);
  const droneX = useTransform(scrollYProgress, [0.72, 0.80], ['150px', '-100px']);
  const droneY = useTransform(scrollYProgress, [0.72, 0.78], ['-200px', '50px']);
  const droneBgOpacity = useTransform(scrollYProgress, [0, 0.71, 0.74, 0.79, 0.81, 1], [0, 0, 1, 1, 0, 0]);

  // Phase 13: Train
  const phase13Opacity = useTransform(scrollYProgress, [0, 0.78, 0.81, 0.85, 0.87, 1], [0, 0, 1, 1, 0, 0]);
  const trainX = useTransform(scrollYProgress, [0.79, 0.86], ['150%', '-150%']);

  // Phase 14: Epic Rocket Launch
  const phase14Opacity = useTransform(scrollYProgress, [0, 0.84, 0.87, 0.92, 0.94, 1], [0, 0, 1, 1, 0, 0]);
  const epicRocketY = useTransform(scrollYProgress, [0.85, 0.93], ['300px', '-500px']);
  const exhaustScale = useTransform(scrollYProgress, [0.86, 0.90], [0.5, 2]);

  // Phase 15: Calendar
  const phase15Opacity = useTransform(scrollYProgress, [0, 0.91, 0.94, 1], [0, 0, 1, 1]);
  const yellowGlowOpacity = useTransform(scrollYProgress, [0, 0.92, 0.95, 1], [0, 0, 1, 1]);
  const calendarScale = useTransform(scrollYProgress, [0.93, 0.98], [0.8, 1]);

  return (
    <div ref={containerRef} className="relative h-[2000vh] bg-slate-950 text-white font-sans overflow-clip">
      <div className="sticky top-0 left-0 flex h-screen w-full flex-col lg:flex-row items-center justify-between overflow-hidden px-6 lg:px-24">
        
        {/* ================= BACKGROUND OVERLAYS ================= */}
        <motion.div style={{ opacity: otLightOpacity }} className="absolute inset-0 bg-slate-100 z-0 pointer-events-none transition-colors" />
        <motion.div style={{ opacity: skyBgOpacity }} className="absolute inset-0 bg-sky-100 z-0 pointer-events-none transition-colors" />
        <motion.div style={{ opacity: droneBgOpacity }} className="absolute inset-0 bg-indigo-950 z-0 pointer-events-none transition-colors" />
        <motion.div style={{ opacity: yellowGlowOpacity }} className="absolute inset-0 bg-yellow-500/10 z-0 pointer-events-none transition-colors" />

        {/* ================= NEW INTRO OVERLAY (GATES & CIRCLE) ================= */}
        <motion.div style={{ opacity: gatesOpacity }} className="absolute inset-0 z-50 flex pointer-events-none">
          {/* Left Gate Panel */}
          <motion.div style={{ x: gateLeftX }} className="w-1/2 h-full bg-amber-400 border-r border-slate-800" />
          {/* Right Gate Panel */}
          <motion.div style={{ x: gateRightX }} className="w-1/2 h-full bg-amber-400 border-l border-slate-800" />
          
          {/* Center Intro Circle */}
          <motion.div
            style={{ scale: introCircleScale, rotate: introCircleRotate, opacity: introCircleOpacity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl z-50"
          >
            <span className="text-white text-xl font-bold uppercase tracking-widest">Begin</span>
          </motion.div>
        </motion.div>

        {/* ================= LEFT SIDE: VISUALS ================= */}
        <div className="relative flex h-1/2 lg:h-full w-full lg:w-1/2 items-center justify-center z-10 pt-10 lg:pt-0 pointer-events-none">
          <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">

            {/* --- PHASES 1-5: Student, Confusions, Success --- */}
            {/* Added x: studentIntroX here so the whole layout block slides cleanly from the center */}
            <motion.div style={{ opacity: studentPhaseOpacity, x: studentIntroX }} className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl"></div>
              
              <motion.div style={{ scale: studentScale }} className="relative z-20 h-48 w-48 lg:h-64 lg:w-64  flex items-center justify-center rounded-2xl ">
                <img src={student} alt="student" />
              </motion.div>
              
              <motion.div style={{ opacity: confusionsOpacity, y: confusionsY }} className="absolute z-10 top-0 left-0 h-12 w-12 lg:h-16 lg:w-16 bg-rose-500/80 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white">??</span>
              </motion.div>
              <motion.div style={{ opacity: confusionsOpacity, y: confusionsY }} className="absolute z-10 bottom-10 right-0 h-12 w-12 bg-orange-500/80 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-xs text-white">Stress</span>
              </motion.div>

              <motion.div style={{ opacity: successOpacity, y: doctorIconY }} className="absolute z-30 -top-12 -right-4 h-20 w-20 lg:h-24 lg:w-24 bg-teal-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-900">
                <span className="text-xs font-bold">Doctor Icon</span>
              </motion.div>
              <motion.div style={{ opacity: successOpacity, y: engineerIconY }} className="absolute z-30 -bottom-10 -left-10 h-24 w-24 lg:h-28 lg:w-28 bg-indigo-500 rounded-lg flex items-center justify-center shadow-2xl border-4 border-slate-900">
                <span className="text-xs font-bold text-center">Engineer Icon</span>
              </motion.div>
            </motion.div>

            {/* --- PHASE 6: Avatar Rocket --- */}
            <motion.div style={{ opacity: phase6Opacity }} className="absolute inset-0 flex items-center justify-center">
              <motion.div style={{ y: avatarCloudsY }} className="absolute bottom-10 w-full h-32 bg-slate-200/20 rounded-full blur-xl" />
              <motion.div style={{ y: avatarRocketY }} className="absolute z-10 h-24 w-12 bg-orange-500 rounded-t-full shadow-[0_10px_40px_rgba(255,165,0,0.5)]"><span className="text-[10px] text-center block mt-8 text-white">Rocket</span></motion.div>
              <div className="relative z-20 h-48 w-48 lg:h-64 lg:w-64 border-2 border-blue-400 bg-slate-900 flex items-center justify-center rounded-full shadow-2xl"><span className="text-blue-400 font-bold">Engineer Avatar</span></div>
            </motion.div>

            {/* --- PHASE 7: Surgeon & OT Room --- */}
            <motion.div style={{ opacity: phase7Opacity }} className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-0 bg-teal-500/30 rounded-full blur-3xl"></div>
              <div className="relative z-20 h-108 w-108 lg:h-64 lg:w-64  flex items-center justify-center rounded-2xl ">
                <img src={doctor} alt="doctor"/>
              </div>
            </motion.div>

            {/* --- PHASE 8: Mech Engineer & Car --- */}
            <motion.div style={{ opacity: phase8Opacity }} className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-3xl"></div>
              <motion.div style={{ x: carX }} className="absolute z-10 bottom-0 h-72 w-106 rounded-xl flex items-center justify-center">
                <img src={car} alt="car" />
                </motion.div>
              <img src={mech} alt="mech" />
            </motion.div>

            {/* --- PHASE 9: Donut Chart --- */}
            <motion.div style={{ opacity: phase9Opacity }} className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-64 w-64 rounded-full border-[30px] border-slate-200 flex items-center justify-center shadow-xl">
                 <motion.svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <motion.circle cx="50" cy="50" r="35" stroke="#0ea5e9" strokeWidth="30" fill="none" strokeDasharray="220" style={{ strokeDashoffset: useTransform(chartDrawProgress, [0, 100], [220, 0]) }}/>
                 </motion.svg>
                 <span className="text-slate-800 text-3xl font-bold z-10">58%</span>
              </div>
            </motion.div>

            {/* --- PHASE 10: Airplane Horizontal --- */}
            <motion.div style={{ opacity: phase10Opacity }} className="absolute inset-0 flex items-center justify-center">
               <motion.div style={{ x: airplaneX }} className="h-32 w-64 bg-white rounded-full flex items-center shadow-2xl relative">
                  <div className="w-16 h-8 bg-sky-500 rounded-r-full absolute right-0"></div>
                  <div className="absolute top-1/2 left-10 flex gap-2">{[1,2,3,4].map(i => <div key={i} className="w-4 h-4 bg-sky-900 rounded-full"></div>)}</div>
                  <span className="absolute -bottom-8 text-sky-900 font-bold w-full text-center">Airplane Asset</span>
               </motion.div>
            </motion.div>

            {/* --- PHASE 11: 8-Icon Grid --- */}
            <motion.div style={{ opacity: phase11Opacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                <motion.div style={{ y: gridBotRowY }} className="grid grid-cols-4 gap-6 w-full px-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="aspect-square bg-slate-800 rounded-lg flex flex-col items-center justify-center p-2 shadow-lg border border-slate-700">
                      <div className="h-8 w-8 bg-blue-500 rounded-full mb-2"></div>
                      <span className="text-[10px] text-center text-slate-400">Security</span>
                    </div>
                  ))}
                </motion.div>
                <motion.div style={{ y: gridTopRowY }} className="grid grid-cols-4 gap-6 w-full px-4">
                  {[5,6,7,8].map(i => (
                    <div key={i} className="aspect-square bg-slate-800 rounded-lg flex flex-col items-center justify-center p-2 shadow-lg border border-slate-700">
                      <div className="h-8 w-8 bg-rose-500 rounded-md mb-2"></div>
                      <span className="text-[10px] text-center text-slate-400">Risk</span>
                    </div>
                  ))}
                </motion.div>
            </motion.div>

            {/* --- PHASE 12: City & Drone --- */}
            <motion.div style={{ opacity: phase12Opacity }} className="absolute inset-0 flex items-center justify-center overflow-visible">
               <motion.div style={{ y: cityParallaxY }} className="absolute bottom-0 w-full flex items-end justify-around h-64 border-b-4 border-indigo-400">
                  <div className="w-20 h-48 bg-indigo-900 border-t-4 border-r-4 border-indigo-500"></div>
                  <div className="w-24 h-64 bg-indigo-800 border-t-4 border-l-4 border-indigo-400"></div>
                  <div className="w-16 h-32 bg-indigo-900 border-t-4 border-indigo-500"></div>
               </motion.div>
               <motion.div style={{ x: droneX, y: droneY, rotate: -5 }} className="absolute z-20 flex flex-col items-center">
                  <div className="w-24 h-8 bg-slate-300 rounded-full flex justify-between items-center px-1 shadow-lg">
                    <div className="w-6 h-1 bg-slate-800 animate-spin"></div><div className="w-4 h-4 bg-blue-500 rounded-full"></div><div className="w-6 h-1 bg-slate-800 animate-spin"></div>
                  </div>
                  <div className="w-12 h-12 bg-amber-600 mt-2 rounded shadow-xl border-2 border-amber-700 flex items-center justify-center text-xs">Box</div>
               </motion.div>
            </motion.div>

            {/* --- PHASE 13: High Speed Train --- */}
            <motion.div style={{ opacity: phase13Opacity }} className="absolute inset-0 flex items-center justify-center">
                <div className="absolute top-1/2 w-[200%] h-4 bg-slate-600"></div>
                <div className="absolute top-1/2 mt-4 w-[200%] flex gap-8">{[...Array(10)].map((_,i) => <div key={i} className="w-8 h-32 border-l-4 border-slate-700 rotate-12"></div>)}</div>
                <motion.div style={{ x: trainX }} className="absolute top-1/2 -mt-16 h-16 w-96 bg-slate-100 rounded-full flex items-center px-4 shadow-2xl border-b-4 border-blue-500">
                    <div className="w-12 h-8 bg-slate-800 rounded-r-2xl absolute right-2"></div>
                    <div className="flex gap-4 ml-8">{[1,2,3,4,5].map(i => <div key={i} className="w-10 h-6 bg-slate-800 rounded"></div>)}</div>
                </motion.div>
            </motion.div>

            {/* --- PHASE 14: Epic Rocket Launch --- */}
            <motion.div style={{ opacity: phase14Opacity }} className="absolute inset-0 flex items-center justify-center">
                <motion.div style={{ y: epicRocketY }} className="relative flex flex-col items-center z-20">
                  <div className="w-24 h-48 bg-slate-100 rounded-t-[100px] rounded-b-xl border-4 border-slate-300 flex flex-col items-center pt-8 shadow-2xl relative z-10">
                     <div className="w-10 h-10 bg-sky-200 rounded-full border-4 border-slate-400 mb-8"></div>
                     <div className="w-full h-8 bg-blue-600 mt-auto rounded-b-lg"></div>
                  </div>
                  <div className="absolute bottom-4 -left-6 w-8 h-20 bg-teal-500 rounded-tl-full z-0"></div>
                  <div className="absolute bottom-4 -right-6 w-8 h-20 bg-teal-500 rounded-tr-full z-0"></div>
                  <motion.div style={{ scaleY: exhaustScale, transformOrigin: "top" }} className="w-12 h-32 bg-gradient-to-b from-yellow-400 via-orange-500 to-transparent rounded-b-full mt-[-10px] z-0 blur-sm"></motion.div>
                </motion.div>
            </motion.div>

            {/* --- PHASE 15: Calendar & Switch --- */}
            <motion.div style={{ opacity: phase15Opacity }} className="absolute inset-0 flex items-center justify-center">
              <div className="relative z-20 h-70 w-70 mt-20  flex items-center justify-center rounded-2xl shadow-2xl">
                <img src={studentSit} alt="" />
              </div>
            </motion.div>

          </div>
        </div>

        {/* ================= RIGHT SIDE: TEXT BLOCKS ================= */}
        <div className="relative flex h-1/2 lg:h-full w-full lg:w-1/2 items-center justify-center z-20 pb-10 lg:pb-0 text-center lg:text-left pointer-events-none">
          
          <motion.div style={{ opacity: text1Opacity, y: text1Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-indigo-400">The Power of Daily Practice</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Transform your routine by diving into targeted booklets every day. Consistent, bite-sized practice builds long-term memory faster than last-minute cramming.</p>
          </motion.div>

          <motion.div style={{ opacity: text2Opacity, y: text2Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-amber-400">Fuel Your Ambition</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Every page turned is a step closer to your goals. Remember why you started: your future self relies on the discipline you build today.</p>
          </motion.div>

          <motion.div style={{ opacity: text3Opacity, y: text3Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-rose-400">Overcoming the Hurdles</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Distractions are loud, and burnout is real. It's okay to feel overwhelmed. Recognizing these roadblocks is the first step to dismantling them.</p>
          </motion.div>

          <motion.div style={{ opacity: text4Opacity, y: text4Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-blue-400">Watch the Noise Fade</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">As you lock into a rhythm, the confusion drops away. Your mind elevates above the stress, leaving you with absolute clarity and focus.</p>
          </motion.div>

          <motion.div style={{ opacity: text5Opacity, y: text5Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-teal-400">Engineer Your Own Success</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Whether you want to heal lives as a doctor or build the future as an engineer, the formula is the same: study smart, study more, and claim your success.</p>
          </motion.div>

          <motion.div style={{ opacity: text6Opacity, y: text6Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-orange-400">Reach the Stratosphere</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Code, build, and launch your ideas into orbit. The sky isn't the limit when you have the engineering mindset to push past the atmosphere.</p>
          </motion.div>

          <motion.div style={{ opacity: text7Opacity, y: text7Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-slate-900 drop-shadow-sm">Precision Saves Lives</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-700 font-medium">Step into the light. When the pressure is at its peak, your preparation takes over. Master the craft, steady your hands, and make a real impact.</p>
          </motion.div>

          <motion.div style={{ opacity: text8Opacity, y: text8Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-purple-400">Design the Future</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">High performance requires heavy engineering. From the drawing board to the dark room, turn raw mechanics into a sleek, undeniable reality.</p>
          </motion.div>

          <motion.div style={{ opacity: text9Opacity, y: text9Y }} className="absolute max-w-lg pointer-events-none text-slate-800">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">The Appeal of Distributed Working</h2>
            <p className="text-base lg:text-xl font-medium text-slate-600">Over half of organizations (58.6%) listed employee morale as the primary benefit. Happiness carries significant weight.</p>
          </motion.div>

          <motion.div style={{ opacity: text10Opacity, y: text10Y }} className="absolute max-w-lg pointer-events-none text-slate-800">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">A Global Perspective</h2>
            <p className="text-base lg:text-xl font-medium text-slate-600">The train, the airport, and the café have increasingly featured as a venue for work in recent years. The future is truly hybrid.</p>
          </motion.div>

          <motion.div style={{ opacity: text11Opacity, y: text11Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-blue-400">Managing the Dark Spots</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Security event response is difficult without physical proximity. We need total visibility to protect our endpoints.</p>
          </motion.div>

          <motion.div style={{ opacity: text12Opacity, y: text12Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-amber-400">Delivering in the Dark</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Employees are empowered to think about where they are most productive. We must ensure the devices we provide are fit for purpose.</p>
          </motion.div>

          <motion.div style={{ opacity: text13Opacity, y: text13Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-teal-400">High Speed Connectivity</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Like a bullet train, enterprise traffic must be secure, fast, and uninterrupted regardless of the underlying infrastructure.</p>
          </motion.div>

          <motion.div style={{ opacity: text14Opacity, y: text14Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-orange-400">The Forecast is Cloudy</h2>
            <p className="text-base lg:text-xl leading-relaxed text-slate-300">Launch your productivity into the stratosphere. With SASE and zero trust, the sky isn't the limit—it's the baseline.</p>
          </motion.div>

          <motion.div style={{ opacity: text15Opacity, y: text15Y }} className="absolute max-w-lg pointer-events-none">
            <h2 className="text-4xl lg:text-6xl font-bold mb-4 text-yellow-400 tracking-tight">Start Today.</h2>
            <p className="text-xl lg:text-2xl leading-relaxed text-yellow-100/90 font-medium mb-6">Mark your calendar.</p>
            <p className="text-base lg:text-lg leading-relaxed text-slate-300">The switch is flipped. The lights are on. Look ahead, commit to the date, and start doing the work right now. Your future begins with today's focus.</p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default MasterScrollyTelling;