import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Settings, Cpu, Globe, Brackets, Terminal } from 'lucide-react';
import SkillBadge from '../components/SkillBadge';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Layout,
      skills: [
        { name: 'React.js', icon: Code2 },
        { name: 'Tailwind CSS', icon: Globe },
        { name: 'JavaScript (ES6+)', icon: Brackets },
        { name: 'Framer Motion', icon: Cpu },
        { name: 'Redux Toolkit', icon: Settings },
        { name: 'HTML5 & CSS3', icon: Layout }
      ]
    },
    {
      title: 'Backend & Databases',
      icon: Database,
      skills: [
        { name: 'Node.js', icon: Terminal },
        { name: 'Express.js', icon: Code2 },
        { name: 'MongoDB', icon: Database },
        { name: 'Mongoose ORM', icon: Database },
        { name: 'RESTful APIs', icon: Globe },
        { name: 'JWT & OAuth', icon: Settings }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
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
            My Technical Toolkit
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-3"
          >
            A curated list of technologies I leverage daily to construct state-of-the-art software systems.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {skillCategories.map((category, catIndex) => {
            const CatIcon = category.icon;
            return (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.15 }}
                className="glass-card p-8 rounded-2xl border border-slate-200/50 dark:border-white/5"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <span className="p-2.5 rounded-xl bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shadow-sm">
                    <CatIcon className="w-6 h-6" />
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Subgrid of Skills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBadge
                      key={skillIndex}
                      name={skill.name}
                      icon={skill.icon}
                      index={skillIndex}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
