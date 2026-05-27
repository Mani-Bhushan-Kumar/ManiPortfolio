import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Code } from 'lucide-react';

const About = () => {
  const journey = [
    {
      type: 'work',
      title: 'Senior Software Engineer',
      organization: 'PixelCraft Technologies',
      duration: '2023 - Present',
      description: 'Architecting dynamic MERN applications, integrating OpenAI API services, and leading frontend performance optimization initiatives.',
      icon: Briefcase,
    },
    {
      type: 'work',
      title: 'Full-Stack Developer',
      organization: 'Vortex Media Studio',
      duration: '2021 - 2023',
      description: 'Developed scalable backend services with Express/MongoDB and created rich immersive frontends using Framer Motion.',
      icon: Briefcase,
    },
    {
      type: 'education',
      title: 'Bachelor of Computer Science',
      organization: 'Aegis Institute of Tech',
      duration: '2017 - 2021',
      description: 'Specialized in Software Engineering, Web Systems development, and Database architectures.',
      icon: GraduationCap,
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            About My Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-3"
          >
            An energetic blend of creative UI/UX engineering and robust full-stack architecture.
          </motion.p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Bio Description (5 columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 rounded-2xl border border-slate-200/50 dark:border-white/5"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Who I Am</h3>
              <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-4">
                I am a passionate software engineer based in San Francisco. My curiosity drives me to master new front-end visual elements while continually building robust, secure backend microservices.
              </p>
              <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-6">
                I believe in writing clean, well-tested code and focusing on details—from responsive fluid layouts down to subtle scroll triggers and form validation interactions.
              </p>

              {/* Quick Achievements list */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-white dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">100%</h4>
                    <p className="text-[10px] text-slate-400">Success Rate</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Code className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">10k+</h4>
                    <p className="text-[10px] text-slate-400">Lines Coded</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Timeline / Journey (7 columns) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 px-2">Professional Timeline</h3>
            <div className="relative pl-6 border-l-2 border-primary-200 dark:border-slate-850 space-y-8 ml-2">
              {journey.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="relative group"
                  >
                    {/* Floating Circle Indicator */}
                    <div className="absolute -left-[38px] top-1 p-2 rounded-full bg-white dark:bg-slate-900 border-2 border-primary-500 dark:border-primary-400 group-hover:bg-primary-500 group-hover:text-white dark:group-hover:bg-primary-400 dark:group-hover:text-slate-900 text-primary-600 dark:text-primary-400 transition-all duration-300 shadow-md">
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    <div className="glass-card p-6 rounded-2xl hover:shadow-md transition-shadow duration-300">
                      <span className="text-[11px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {item.duration}
                      </span>
                      <h4 className="text-lg font-bold text-slate-800 dark:text-white mt-3">{item.title}</h4>
                      <h5 className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.organization}</h5>
                      <p className="text-sm text-slate-600 dark:text-slate-350 mt-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
