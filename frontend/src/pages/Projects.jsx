import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [availableTags, setAvailableTags] = useState(['All']);

  // Fetch projects from MERN API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        if (data.success) {
          setProjects(data.data);
          
          // Parse all unique tags dynamically
          const tags = new Set(['All']);
          data.data.forEach(proj => {
            if (proj.tags && Array.isArray(proj.tags)) {
              proj.tags.forEach(t => tags.add(t));
            }
          });
          setAvailableTags(Array.from(tags));
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Filter projects based on Search and Selected Tag
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.tags && project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesTag = selectedTag === 'All' || (project.tags && project.tags.includes(selectedTag));

    return matchesSearch && matchesTag;
  });

  return (
    <section id="projects" className="py-24 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-300">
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
            My Portfolio Showpieces
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-3"
          >
            A dynamic display of client deliverables and open-source applications built with modern tools.
          </motion.p>
        </div>

        {/* Filter Controls (Search Bar & Tag List) */}
        <div className="glass-card p-5 rounded-2xl mb-12 border border-slate-200/50 dark:border-white/5 flex flex-col md:flex-row items-center gap-4 justify-between">
          {/* Search Bar */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by title, details, or technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl glass-input text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Sliders Title / Mobile Tag Filter Heading */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 select-none">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTER BY TAG</span>
          </div>
        </div>

        {/* Tags List */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {availableTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 text-xs font-bold rounded-full border transition-all duration-250 cursor-pointer shadow-sm ${
                selectedTag === tag
                  ? 'bg-primary-600 border-primary-600 text-white shadow-primary-500/25 scale-105'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Shimmer Skeletons for Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card rounded-2xl overflow-hidden h-[420px] flex flex-col animate-pulse">
                <div className="w-full aspect-video bg-slate-200 dark:bg-slate-800"></div>
                <div className="p-6 flex-grow flex flex-col space-y-4">
                  <div className="h-6 w-2/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-4 w-4/6 bg-slate-200 dark:bg-slate-800 rounded mt-auto"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Cards Panel with AnimatePresence Transitions */
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 glass-card rounded-2xl max-w-lg mx-auto"
          >
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">No Projects Found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm max-w-sm mx-auto leading-relaxed">
              We couldn't find any projects matching your current query. Try adjusting your tags or searching different keywords!
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('All');
              }}
              className="mt-6 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs shadow-md"
            >
              Reset Filters
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Projects;
