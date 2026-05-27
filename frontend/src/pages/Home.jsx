import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import Typewriter from '../components/Typewriter';

const Home = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const words = ['Full-Stack Developer', 'UI/UX Craftsperson', 'MERN Stack Specialist', 'Problem Solver'];

  return (
    <section id="home" className="relative flex items-center justify-center min-h-screen pt-24 overflow-hidden">
      
      {/* Background Gradients and Ambient Circles */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary-300/30 dark:bg-primary-900/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-300/30 dark:bg-indigo-900/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '3s' }}></div>

      <div className="relative z-10 grid items-center w-full grid-cols-1 gap-12 px-6 py-12 mx-auto max-w-7xl lg:grid-cols-12">
        
        {/* Hero Copy (8 columns wide) */}
        <div className="flex flex-col items-start text-left lg:col-span-7">
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-200/50 dark:border-primary-800/30 text-xs font-semibold mb-6 shadow-sm shadow-primary-500/5"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Open for new client collaboration</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight"
          >
            Hi, I'm <span className="text-transparent bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text dark:from-primary-400 dark:to-indigo-350">ManiBhushan</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl font-semibold text-slate-700 dark:text-slate-200 mt-4 min-h-[40px]"
          >
            I am a <Typewriter words={words} />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl mt-6 text-base leading-relaxed sm:text-lg text-slate-600 dark:text-slate-350"
          >
            I specialize in designing and engineering high-performance web applications that offer premium visual aesthetics, intuitive micro-animations, and clean, responsive UI layouts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col w-full gap-4 mt-8 sm:flex-row sm:w-auto"
          >
            <button
              onClick={handleScrollToContact}
              className="group flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-lg shadow-primary-500/25 transition-all duration-300 cursor-pointer hover:shadow-primary-500/35"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <a
              href="#projects"
              className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-200"
            >
              <span>View Projects</span>
            </a>
          </motion.div>
        </div>

        {/* Hero Design Asset (5 columns wide) */}
        <div className="relative flex justify-center py-12 lg:col-span-5 lg:py-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-72 h-72 sm:w-80 sm:h-80"
          >
            {/* Background Floating Rings */}
            <div className="absolute inset-0 border-2 border-dashed border-primary-500/20 dark:border-primary-400/20 rounded-full animate-[spin_40s_linear_infinite]"></div>
            <div className="absolute -inset-4 border border-indigo-500/10 dark:border-indigo-400/10 rounded-full animate-[spin_60s_linear_infinite] [animation-direction:reverse]"></div>

            {/* Profile Card Container (Glassmorphic Mockup) */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute inset-2 glass-card rounded-[32px] overflow-hidden flex flex-col items-center justify-center p-6 border border-white/30 dark:border-white/10"
            >
              <div className="w-32 h-32 overflow-hidden border-4 rounded-full shadow-md border-white/80 dark:border-slate-800/80">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
                  alt="Alex Rivera Profile"
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-slate-800 dark:text-white">Alex Rivera</h3>
              <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-primary-600 dark:text-primary-400">Full-Stack Architect</p>
              
              {/* Fake Micro-Stats inside Card */}
              <div className="grid w-full grid-cols-3 gap-4 pt-4 mt-6 text-center border-t border-slate-200/50 dark:border-slate-700/30">
                <div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">5+</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Years Exp</p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">50+</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Projects</p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">12+</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Techs</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
