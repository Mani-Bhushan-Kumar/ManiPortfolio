import React from 'react';
import { motion } from 'framer-motion';

const SkillBadge = ({ name, icon: Icon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.05 }}
      className="glass-card flex items-center gap-3 px-5 py-4 rounded-xl shadow-sm hover:shadow-md cursor-default border border-slate-200/50 dark:border-white/5 transition-all duration-200"
    >
      {Icon && (
        <span className="p-2 rounded-lg bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400">
          <Icon className="w-5 h-5" />
        </span>
      )}
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {name}
      </span>
    </motion.div>
  );
};

export default SkillBadge;
